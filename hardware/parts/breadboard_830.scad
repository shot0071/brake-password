// =====================================================================
//  Solderless breadboard 830 points - recognisable preview model
//  HackLock / STHDF 2026/27. Preview only, not for printing.
//
//  Local frame (same as the box file: translate([BB_X0, BB_Y0, FLOOR])):
//    origin = bottom corner, X = long side (164), Y = short side (54), Z = up
//    terminal strips: columns 1..63 along X, rows a..e (low Y) and f..j (high Y)
//    power rails: two rows on each long edge (red +, blue -)
//
//  Holes are drawn as thin dark tiles, not boolean cuts, so the model renders
//  and exports to STL in seconds (830 real holes would take minutes).
//
//  Usage:  use <parts/breadboard_830.scad>
//          breadboard_830();
//          bb_hole("a", 30)           // [x, y, z] of a terminal hole on the top face
//          bb_rail("+", 1, 12)        // rail side 0 = low Y, 1 = high Y; hole index 0..49
// =====================================================================

/* [Preview] */
only_group = "all";   // [all, body, holes, red, blue, marks]

/* [Hidden] */
$fn = 16;

BB     = [164, 54, 9];   // [m] drotik-elektro breadboard used in the box file
PITCH  = 2.54;
COLS   = 63;
X0     = (BB[0] - (COLS - 1) * PITCH) / 2;     // centre of column 1
GROOVE = [BB[0] - 6, 2.6, 2.2];               // centre channel
ROWS   = ["a","b","c","d","e","f","g","h","i","j"];
RAIL_DY = [4.9, 7.44];                         // rail row centres from the edge [e]

function row_y(r) = let(i = search([r], ROWS)[0])
    (i < 5) ? BB[1] / 2 - 3.81 - (4 - i) * PITCH : BB[1] / 2 + 3.81 + (i - 5) * PITCH;
function col_x(c) = X0 + (c - 1) * PITCH;
function bb_hole(r, c) = [col_x(c), row_y(r), BB[2]];

// rails: 10 groups of 5 holes, one empty pitch between groups
function rail_x(k) = X0 + (2 + floor(k / 5) * 6 + k % 5) * PITCH;
function rail_y(sign, side) =                 // sign "+" = outer row, "-" = inner row
    side == 0 ? (sign == "+" ? RAIL_DY[0] : RAIL_DY[1])
              : (sign == "+" ? BB[1] - RAIL_DY[0] : BB[1] - RAIL_DY[1]);
function bb_rail(sign, side, k) = [rail_x(k), rail_y(sign, side), BB[2]];

module grp(g, only) { if (only == "all" || only == g) children(); }

module tile(p) { translate([p[0] - 0.55, p[1] - 0.55, p[2]]) cube([1.1, 1.1, 0.03]); }

module breadboard_830(only = "all") {
    // ---------------- white body with the centre channel and rail separators
    grp("body", only) color("#f3f3ef") difference() {
        cube(BB);
        translate([(BB[0] - GROOVE[0]) / 2, BB[1] / 2 - GROOVE[1] / 2, BB[2] - GROOVE[2]]) cube(GROOVE + [0, 0, 1]);
        for (y = [10.0, BB[1] - 10.0])     // shallow grooves that split off the rails
            translate([1, y - 0.3, BB[2] - 0.4]) cube([BB[0] - 2, 0.6, 1]);
    }

    // ---------------- holes: 630 terminal + 200 rail = 830
    grp("holes", only) color("#2a2a2a") {
        for (r = ROWS, c = [1:COLS]) tile(bb_hole(r, c));
        for (side = [0, 1], s = ["+", "-"], k = [0:49]) tile(bb_rail(s, side, k));
    }

    // ---------------- red / blue rail lines and printed numbers / letters
    for (side = [0, 1]) {
        yp = rail_y("+", side); ym = rail_y("-", side);
        dir = side == 0 ? -1 : 1;
        grp("red", only) color("#d32f2f") translate([X0, yp + dir * 1.9 - 0.25, BB[2]])
            cube([(COLS - 1) * PITCH, 0.5, 0.04]);
        grp("blue", only) color("#1e5bd8") translate([X0, ym - dir * 1.9 - 0.25, BB[2]])
            cube([(COLS - 1) * PITCH, 0.5, 0.04]);
    }
    grp("marks", only) color("#7a7a7a") translate([0, 0, BB[2]]) linear_extrude(0.04) {
        for (c = [1, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60]) for (y = [row_y("a") - 2.3, row_y("j") + 2.3])
            translate([col_x(c), y]) text(str(c), size = 1.3, font = "Liberation Sans",
                                          halign = "center", valign = "center");
        for (r = ROWS) for (x = [X0 - 2.0, col_x(COLS) + 2.0])
            translate([x, row_y(r)]) text(r, size = 1.3, font = "Liberation Sans",
                                          halign = "center", valign = "center");
    }
    for (side = [0, 1]) {
        grp("red", only) color("#d32f2f") translate([X0 - 2.0, rail_y("+", side), BB[2]]) linear_extrude(0.04)
            text("+", size = 1.8, font = "Liberation Sans:style=Bold", halign = "center", valign = "center");
        grp("blue", only) color("#1e5bd8") translate([X0 - 2.0, rail_y("-", side), BB[2]]) linear_extrude(0.04)
            text("-", size = 2.2, font = "Liberation Sans:style=Bold", halign = "center", valign = "center");
    }
}

// ---------------- stand-alone preview
breadboard_830(only_group);
