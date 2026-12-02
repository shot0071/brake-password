// =====================================================================
//  4x4 membrane keypad (with flat ribbon and 8-pin female connector)
//  HackLock / STHDF 2026/27. Preview only, not for printing.
//
//  Two frames:
//    keypad_4x4_flat()  - lying on the table, keys facing +Z,
//                         X = width (69), Y = height (77, row "1 2 3 A" at the top),
//                         origin = lower-left corner of the back face, ribbon towards -Y
//    keypad_4x4()       - as mounted on the box front wall: stands in the XZ plane,
//                         keys face -Y, back face at Y = 0, exactly where the box file
//                         places it: translate([KP_X0, 0, KP_Z0]) keypad_4x4();
//
//  Layout and colours like the team's keypad: digits blue, A-D / * / # red.
//  [m] = measured / common value, [e] = estimated.
// =====================================================================

/* [Preview] */
mounted     = false;    // true = stand it up as on the box wall
ribbon_len  = 85;       // [0:5:120]
only_group  = "all";    // [all, panel, keys_blue, keys_red, legends, ribbon, connector]

/* [Hidden] */
$fn = 24;

KP       = [69, 77];     // [m] panel width x height (matches KP in the box file)
KP_T     = 0.8;          // [e] panel thickness
KEY      = [12.5, 11.0]; // [e] key size
KEY_T    = 0.5;          // [e] embossed key height
PITCH    = [15.5, 15.5]; // [e] key pitch
KEYS_TOP = 8.5;          // [e] margin from the top edge to the first key row
RIB_W    = 20.5;         // [e] ribbon width, 8 traces at 2.54 mm
CONN     = [20.8, 6.5, 2.6];   // [e] 8-pin female housing (2.54 mm pitch)

LABELS = [["1","2","3","A"], ["4","5","6","B"], ["7","8","9","C"], ["*","0","#","D"]];
function is_red(s) = s == "A" || s == "B" || s == "C" || s == "D" || s == "*" || s == "#";
function key_pos(r, c) =
    [(KP[0] - 3 * PITCH[0]) / 2 + c * PITCH[0], KP[1] - KEYS_TOP - KEY[1] / 2 - r * PITCH[1]];

// connector pins, left to right = R1 R2 R3 R4 C1 C2 C3 C4 (common keypad pin-out)
function keypad_pin_flat(i, len = 85) = [KP[0] / 2 + (i - 3.5) * 2.54, -len - CONN[1], KP_T / 2];
function keypad_pin(i, len = 85) = let(p = keypad_pin_flat(i, len)) [p[0], -p[2], p[1]];

module grp(g, only) { if (only == "all" || only == g) children(); }

module keypad_4x4_flat(ribbon_len = 85, only = "all") {
    // ---------------- panel: black with a thin light frame line
    grp("panel", only) color("#151515") cube([KP[0], KP[1], KP_T]);
    grp("legends", only) color("#d9d9d9") translate([0, 0, KP_T]) linear_extrude(0.04) difference() {
        translate([2, 2]) square([KP[0] - 4, KP[1] - 4]);
        translate([2.6, 2.6]) square([KP[0] - 5.2, KP[1] - 5.2]);
    }

    // ---------------- keys
    for (r = [0:3], c = [0:3]) {
        s = LABELS[r][c];
        p = key_pos(r, c);
        grp(is_red(s) ? "keys_red" : "keys_blue", only)
            color(is_red(s) ? "#d23a3a" : "#3b8fe0")
                translate([p[0] - KEY[0] / 2, p[1] - KEY[1] / 2, KP_T]) rounded_key();
        grp("legends", only) color("white")
            translate([p[0], p[1] + (s == "*" ? -1.2 : 0), KP_T + KEY_T]) linear_extrude(0.05)
                text(s, size = (s == "*") ? 7 : 5.2, font = "Liberation Sans:style=Bold",
                     halign = "center", valign = "center");
    }

    // ---------------- flat ribbon with 8 visible traces
    if (ribbon_len > 0) {
        grp("ribbon", only) color([0.85, 0.85, 0.80, 0.85])
            translate([KP[0] / 2 - RIB_W / 2, -ribbon_len, 0]) cube([RIB_W, ribbon_len + 1, 0.25]);
        grp("ribbon", only) color("#9aa0a6") for (i = [0:7])
            translate([KP[0] / 2 + (i - 3.5) * 2.54 - 0.4, -ribbon_len, 0.25]) cube([0.8, ribbon_len + 1, 0.02]);
        grp("connector", only) color("#111")
            translate([KP[0] / 2 - CONN[0] / 2, -ribbon_len - CONN[1], -CONN[2] / 2 + 0.12]) cube(CONN);
        grp("connector", only) color("gold") for (i = [0:7])
            translate([KP[0] / 2 + (i - 3.5) * 2.54, -ribbon_len - CONN[1] - 0.01, 0.12])
                rotate([90, 0, 0]) cube([1.0, 1.0, 0.05], center = true);
    }
}

module rounded_key() {
    r = 1.6;
    hull() for (x = [r, KEY[0] - r], y = [r, KEY[1] - r]) translate([x, y, 0]) cylinder(r = r, h = KEY_T);
}

// mounted on the box wall: keys face -Y, panel back at Y = 0, ribbon hangs down (-Z)
module keypad_4x4(ribbon_len = 85, only = "all") {
    rotate([90, 0, 0]) keypad_4x4_flat(ribbon_len, only);
}

// ---------------- stand-alone preview
if (mounted) keypad_4x4(ribbon_len, only_group);
else         keypad_4x4_flat(ribbon_len, only_group);
