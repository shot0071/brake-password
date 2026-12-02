#!/usr/bin/env python3
"""Build the HackLock 3D web viewer from the OpenSCAD sources.

  1. asks OpenSCAD for anchor points (pins, holes, LED legs, cable hole) -> site/model/wires.json
  2. exports every piece / colour group to STL (cached in build/stl)
  3. packs all meshes into one GLB with named nodes "piece|group"   -> site/model/hacklock.glb
     (+ a base64 copy, hacklock.glb.b64.txt, for hosts that refuse .glb)

Usage:   python3 tools/web3d/build.py            # incremental (reuses cached STL)
         python3 tools/web3d/build.py --clean    # re-export everything
Needs:   openscad (2021.01+), fonts-liberation, pip install -r tools/web3d/requirements.txt
"""
import base64, json, os, re, shutil, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
import trimesh
from trimesh.visual.material import PBRMaterial

HERE = os.path.dirname(os.path.abspath(__file__))
EXPORT = os.path.join(HERE, "export.scad")
STL = os.path.join(HERE, "build", "stl")
OUT = os.path.join(HERE, "site", "model")
OPENSCAD = os.environ.get("OPENSCAD", "openscad")

# piece, group, colour (sRGB 0..1, alpha), metallic, roughness.
# A piece/group pair must exist in export.scad and in the part's grp("...") tags.
PIECES = [
 ("box","all",(0.30,0.52,0.72,1),0,0.7), ("lid","all",(0.52,0.74,0.92,1),0,0.7),
 ("esp","pcb",(0.09,0.10,0.12,1),0,0.6), ("esp","module",(0.12,0.17,0.28,1),0,0.6),
 ("esp","antenna",(0.85,0.70,0.20,1),0.6,0.4), ("esp","shield",(0.80,0.81,0.83,1),0.8,0.35),
 ("esp","cantext",(0.25,0.26,0.28,1),0,0.6), ("esp","headers",(0.85,0.71,0.16,1),0,0.6),
 ("esp","pins",(0.95,0.78,0.25,1),0.8,0.3), ("esp","usb",(0.78,0.79,0.81,1),0.8,0.35),
 ("esp","buttons",(0.85,0.85,0.85,1),0,0.6), ("esp","chips",(0.13,0.13,0.14,1),0,0.5),
 ("esp","pled",(0.9,0.1,0.1,1),0,0.4), ("esp","smd",(0.63,0.48,0.31,1),0,0.6),
 ("esp","silk",(0.95,0.95,0.95,1),0,0.8), ("esp","dupont",(0.07,0.07,0.08,1),0,0.6),
 ("bb","body",(0.95,0.95,0.93,1),0,0.8), ("bb","holes",(0.16,0.16,0.16,1),0,0.9),
 ("bb","red",(0.83,0.18,0.18,1),0,0.8), ("bb","blue",(0.12,0.36,0.85,1),0,0.8), ("bb","marks",(0.48,0.48,0.48,1),0,0.8),
 ("res","res_body",(0.85,0.76,0.60,1),0,0.6), ("res","res_band0",(0.83,0.18,0.18,1),0,0.6),
 ("res","res_band1",(0.83,0.18,0.18,1),0,0.6), ("res","res_band2",(0.43,0.23,0.09,1),0,0.6),
 ("res","res_band3",(0.79,0.64,0.16,1),0.5,0.4), ("res","res_leads",(0.75,0.77,0.78,1),0.8,0.35),
 ("led","led_body",(0.85,0.08,0.08,0.75),0,0.2), ("led","led_legs",(0.75,0.77,0.78,1),0.8,0.35),
 ("kp","panel",(0.08,0.08,0.08,1),0,0.7), ("kp","keys_blue",(0.23,0.56,0.88,1),0,0.45),
 ("kp","keys_red",(0.82,0.23,0.23,1),0,0.45), ("kp","legends",(0.97,0.97,0.97,1),0,0.6),
 ("servo","body",(0.16,0.36,0.85,0.88),0,0.35), ("servo","cap",(0.16,0.36,0.85,0.88),0,0.35),
 ("servo","horn",(0.96,0.96,0.96,1),0,0.6), ("servo","screws",(0.72,0.72,0.72,1),0.6,0.4),
 ("servo","label",(0.97,0.97,0.97,1),0,0.6), ("servo","cable0",(0.42,0.23,0.12,1),0,0.6),
 ("servo","cable1",(0.78,0.16,0.16,1),0,0.6), ("servo","cable2",(0.94,0.54,0.11,1),0,0.6),
]

def scad(args, out):
    return subprocess.run([OPENSCAD, *args, "-o", out, EXPORT], capture_output=True, text=True, timeout=900)

# ------------------------------------------------------------------ 1. anchors + wires
def anchors():
    tmp = os.path.join(HERE, "build", "anchors.csg")
    r = scad(["-D", 'piece="anchors"'], tmp)
    A = {}
    for m in re.finditer(r'ECHO: "A\|([^|]+)\|(\[[^\]]*\])"', r.stderr + r.stdout):
        A[m.group(1)] = json.loads(m.group(2))
    if not A:
        sys.exit("No anchors from OpenSCAD:\n" + r.stderr[-2000:])
    return A

def wires(A):
    up = lambda p, dz: [p[0], p[1], p[2] + dz]
    W = []
    def wire(id_, label, color, sig, pts):
        W.append(dict(id=id_, label=label, color=color, sig=sig, pts=[[round(c, 2) for c in p] for p in pts]))
    # keypad: ribbon through the wall slot, 8-pin connector inside, Dupont wires to the ESP32
    slot, CONN_Y = A["kp_slot"], 24.5
    kp_pins = ["IO13", "IO14", "IO27", "IO26", "IO25", "IO33", "IO32", "IO23"]   # rows {13,14,27,26}, cols {25,33,32,23}
    kp_names = ["R1", "R2", "R3", "R4", "C1", "C2", "C3", "C4"]
    cols = ["#8d5a3b", "#e53935", "#fb8c00", "#fdd835", "#43a047", "#1e88e5", "#8e24aa", "#b0bec5"]
    for i, n in enumerate(kp_pins):
        x0, t = slot[0] + (i - 3.5) * 2.54, A["esp_" + n]
        mid = [(x0 + t[0]) / 2, (CONN_Y + t[1]) / 2 + (6 if t[1] < 20 else 0), 9 + i * 0.35]
        wire("kp" + str(i), f"Keypad {kp_names[i]} → GPIO {n[2:]}", cols[i], "kp", [[x0, CONN_Y, 7], [x0, CONN_Y + 3, 8], mid, up(t, -3), t])
    # servo cable: around the back corner, through the hole in the right wall
    s, h = A["servo_cable"], A["cable_hole"]
    def servo_path(off):
        return [[s[0], s[1] - off, s[2]], [s[0], s[1] - off, s[2] - 10], [s[0] - 6, 100 - off, 52],
                [181, h[1] - off, h[2]], [h[0] + 2.4, h[1] - off, h[2]], [h[0] - 8, h[1] - off, h[2] - 2]]
    sig = A["esp_IO18"]
    wire("sv_sig", "Servo signal → GPIO 18", "#f39c12", "servo", servo_path(1) + [[140, 60, 40], [80, 28, 26], [45, 4, 14], up(sig, -3), sig])
    wire("sv_vcc", "Servo +5 V → breadboard + rail", "#d32f2f", "power", servo_path(0) + [[158, 90, 30], up(A["rail_1p46"], 6), A["rail_1p46"]])
    wire("sv_gnd", "Servo GND → breadboard − rail", "#6d3b17", "power", servo_path(-1) + [[163, 90, 28], up(A["rail_1m49"], 6), A["rail_1m49"]])
    # power (ASSUMED layout, check against the real build)
    e5, eg = A["esp_5V"], A["esp_GND"]
    wire("p5v", "ESP32 5V → breadboard + rail", "#ff5252", "power", [e5, up(e5, -3), [10, 60, 20], up(A["rail_1p0"], 8), A["rail_1p0"]])
    wire("pgnd", "ESP32 GND → breadboard − rail", "#212121", "power", [eg, up(eg, -3), [21, 60, 18], up(A["rail_1m3"], 8), A["rail_1m3"]])
    wire("gbr", "GND bridge between the two − rails", "#424242", "power",
         [A["rail_0m49"], up(A["rail_0m49"], 8), [157, 72, 18], up(A["rail_1m46"], 8), A["rail_1m46"]])
    # red LED: GPIO 21 -> resistor (col 25) -> col 26 -> LED anode, cathode -> − rail (ASSUMED positions)
    io21 = A["esp_IO21"]
    wire("led_io", "GPIO 21 → resistor (row a, col 25)", "#2e7d32", "led", [io21, up(io21, -3), [55, 30, 14], up(A["bb_a25"], 10), A["bb_a25"]])
    wire("led_an", "Resistor (col 26) → LED anode", "#ffd54f", "led",
         [A["bb_b26"], up(A["bb_b26"], 12), [105, 40, 52], [A["led_a"][0], A["led_a"][1] + 8, 60], A["led_a"]])
    wire("led_k", "LED cathode → − rail", "#111111", "led",
         [A["led_k"], [A["led_k"][0], A["led_k"][1] + 6, 58], [148, 42, 30], up(A["rail_0m46"], 8), A["rail_0m46"]])
    return dict(wires=W, slot=slot, conn_y=CONN_Y, axis=A["axis"], dims=A["dims"], kp=A["kp"])

# ------------------------------------------------------------------ 2. STL export
def export(item):
    piece, g = item[0], item[1]
    out = os.path.join(STL, f"{piece}__{g}.stl")
    if os.path.exists(out) and os.path.getsize(out) > 100:
        return item, out, ""
    r = scad(["-D", f'piece="{piece}"', "-D", f'g="{g}"', "-D", "$fn=40"], out)
    ok = os.path.exists(out) and os.path.getsize(out) > 100
    return item, out if ok else None, "" if ok else r.stderr[-500:]

def main():
    if "--clean" in sys.argv:
        shutil.rmtree(os.path.join(HERE, "build"), ignore_errors=True)
    os.makedirs(STL, exist_ok=True); os.makedirs(OUT, exist_ok=True)
    data = wires(anchors())
    json.dump(data, open(os.path.join(OUT, "wires.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    print(f"wires.json: {len(data['wires'])} wires")

    with ThreadPoolExecutor(max_workers=os.cpu_count() or 2) as ex:
        results = list(ex.map(export, PIECES))
    scene, tris, failed = trimesh.Scene(), 0, 0
    for (piece, g, col, met, rough), path, err in results:
        if not path:
            print("FAILED", piece, g, err); failed += 1; continue
        m = trimesh.load(path, force="mesh"); m.merge_vertices()
        mat = PBRMaterial(name=f"{piece}|{g}",
                          baseColorFactor=[int(255 * (c ** 2.2 if i < 3 else c)) for i, c in enumerate(col)],  # sRGB -> linear
                          metallicFactor=met, roughnessFactor=rough,
                          alphaMode="BLEND" if col[3] < 1 else "OPAQUE")
        m.visual = trimesh.visual.TextureVisuals(material=mat)
        scene.add_geometry(m, node_name=f"{piece}|{g}", geom_name=f"{piece}|{g}")
        tris += len(m.faces)
    glb = scene.export(file_type="glb")
    open(os.path.join(OUT, "hacklock.glb"), "wb").write(glb)
    open(os.path.join(OUT, "hacklock.glb.b64.txt"), "w").write(base64.b64encode(glb).decode())
    print(f"hacklock.glb: {len(glb)/1e6:.2f} MB, {tris} triangles, {failed} failed groups")
    sys.exit(1 if failed else 0)

if __name__ == "__main__":
    main()
