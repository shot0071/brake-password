// =====================================================================
//  Micro servo SG90 (9 g, 180 degrees) - recognisable preview model
//  HackLock / STHDF 2026/27. Preview only, not for printing.
//
//  Local frame:
//    origin = on the output shaft axis, at the TOP face of the main body
//    +Z     = direction the output shaft points
//    X      = along the long side of the body; the shaft sits SV_SHAFT mm
//             from the -X short side, the cable leaves at the +X short side
//    Y      = across the body (width SV_W)
//
//  Dimensions follow the box file (SV_* constants) and the common SG90 drawing.
//  [m] = common datasheet value, [e] = estimated, check with calipers.
//
//  Usage:  use <parts/servo_sg90.scad>
//          servo_sg90(horn_angle = 90);          // horn rotated 90 degrees
//          servo_sg90(only = "body");            // one colour group, for STL export
//          servo_wire_end();                     // [x, y, z] where the cable ends
// =====================================================================

/* [Preview] */
horn_angle_preview = 0;      // [0:5:180]
show_cable         = true;
only_group         = "all";  // [all, body, cap, horn, screws, cable0, cable1, cable2, connector, label]

/* [Hidden] */
$fn = 40;

SV_L       = 22.5;   // [m] body length (X)
SV_W       = 11.8;   // [m] body width  (Y)
SV_H       = 22.7;   // [m] body height (Z, below the origin)
SV_SHAFT   = 5.9;    // [m] shaft axis from the -X short side
SV_TAB     = 4.85;   // [m] tab overhang on each side -> 32.2 mm total
SV_TAB_Z   = 4.3;    // [m] tabs start 4.3 mm below the top face
SV_TAB_T   = 2.5;    // [m] tab thickness
SV_HOLE_D  = 2.0;    // [m]
SV_HOLE_SP = 27.8;   // [m] distance between the two mounting holes
GEAR_H     = 4.0;    // [e] height of the gear tower above the body
SPLINE_D   = 4.8;    // [m] output spline
SPLINE_H   = 2.5;    // [e] spline above the gear tower -> horn at 6.5 mm (HORN_GAP)
HORN_T     = 1.6;    // [e]
HORN_LEN   = 16.0;   // [e] single-arm horn, from shaft to tip

BODY_COL   = [0.16, 0.36, 0.85, 0.80];   // translucent blue, typical SG90
CABLE_COL  = ["#6b3a1e", "#c62828", "#ef8a1c"];   // brown = GND, red = +5 V, orange = signal

BODY_X0 = -SV_SHAFT;                      // body spans X = [BODY_X0, BODY_X0 + SV_L]
BODY_XC = BODY_X0 + SV_L / 2;

HORN_GAP   = 6.5;    // [m] body top -> outer face of the horn arm (box file: HORN_GAP)
function servo_horn_z() = HORN_GAP - HORN_T;         // underside of the horn arm
function servo_wire_end(len = 60) = [BODY_X0 + SV_L + len, 0, -SV_H + 3];

module grp(g, only) { if (only == "all" || only == g) children(); }

module servo_sg90(horn_angle = 0, cable = true, cable_len = 60, only = "all") {
    // ---------------- main body with mounting tabs
    grp("body", only) color(BODY_COL) difference() {
        union() {
            translate([BODY_X0, -SV_W / 2, -SV_H]) cube([SV_L, SV_W, SV_H]);
            translate([BODY_XC - SV_L / 2 - SV_TAB, -SV_W / 2, -SV_TAB_Z - SV_TAB_T])
                cube([SV_L + 2 * SV_TAB, SV_W, SV_TAB_T]);
        }
        for (s = [-1, 1]) {
            translate([BODY_XC + s * SV_HOLE_SP / 2, 0, -20]) cylinder(d = SV_HOLE_D, h = 30);
            // slot from the hole to the tab edge (as on the real part)
            translate([BODY_XC + s * (SV_HOLE_SP / 2 + 1.5), 0, -10]) cube([3, 0.9, 30], center = true);
        }
        // thin seams between the three body shells
        for (z = [-SV_TAB_Z + 0.3, -SV_H + 3.5])
            translate([BODY_X0 - 1, -SV_W, z]) cube([SV_L + 2, 2 * SV_W, 0.25]);
    }

    // ---------------- gear tower: big boss on the shaft + small boss next to it
    grp("cap", only) color(BODY_COL) {
        cylinder(d = SV_W, h = GEAR_H);
        translate([6.0, 0, 0]) cylinder(d = 5.5, h = GEAR_H);
        hull() { cylinder(d = 7, h = GEAR_H); translate([6.0, 0, 0]) cylinder(d = 5.5, h = GEAR_H); }
    }
    grp("screws", only) color("#e9e9e9")
        translate([0, 0, GEAR_H]) cylinder(d = SPLINE_D, h = SPLINE_H, $fn = 20);   // white spline

    // ---------------- single-arm horn (rotates with the shaft)
    // flat arm on top (its outer face is HORN_GAP above the body), hub below it around the spline
    grp("horn", only) color("white") rotate(horn_angle) difference() {
        union() {
            translate([0, 0, GEAR_H + 0.3]) cylinder(d = 7, h = HORN_GAP - GEAR_H - 0.3);   // hub
            translate([0, 0, servo_horn_z()]) hull() {
                cylinder(d = 6.5, h = HORN_T);
                translate([HORN_LEN, 0, 0]) cylinder(d = 3.6, h = HORN_T);
            }
        }
        for (i = [0:5]) translate([5.5 + i * 2, 0, 0]) cylinder(d = 1.1, h = 10, $fn = 10);
        translate([0, 0, GEAR_H]) cylinder(d = 2.2, h = 6, $fn = 12);
    }
    grp("screws", only) color("#9a9a9a") translate([0, 0, HORN_GAP])
        difference() { cylinder(d = 3.8, h = 0.8); translate([-1.5, -0.3, 0.4]) cube([3, 0.6, 1]); }

    // ---------------- label on the side of the body
    grp("label", only) color("white")
        translate([BODY_XC, -SV_W / 2 - 0.01, -SV_H / 2 - 2]) rotate([90, 0, 0]) linear_extrude(0.05) {
            translate([0, 2.2]) text("SG90", size = 3.2, font = "Liberation Sans:style=Bold", halign = "center", valign = "center");
            translate([0, -2.0]) text("9g micro servo", size = 1.5, font = "Liberation Sans", halign = "center", valign = "center");
        }

    // ---------------- 3-wire flat cable out of the +X short side, near the bottom
    if (cable) for (i = [0:2]) grp(str("cable", i), only) color(CABLE_COL[i])
            translate([BODY_X0 + SV_L - 0.5, (i - 1) * 1.0, -SV_H + 3])
                rotate([0, 90, 0]) cylinder(d = 1.0, h = cable_len + 0.5, $fn = 10);
    if (cable && cable_len > 20) grp("connector", only) color("#111")            // 3-pin female connector
        translate([BODY_X0 + SV_L + cable_len, -3.9, -SV_H + 3 - 1.3]) cube([14, 7.8, 2.6]);
}

// ---------------- stand-alone preview
servo_sg90(horn_angle = horn_angle_preview, cable = show_cable, only = only_group);
