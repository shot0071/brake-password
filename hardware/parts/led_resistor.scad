// =====================================================================
//  5 mm LED and 0.25 W axial resistor (220 ohm) - preview models
//  HackLock / STHDF 2026/27. Preview only, not for printing.
//
//  led_5mm()      origin = centre of the flange underside, +Z = light direction,
//                 legs go down (-Z); anode (long leg, +) at +X, cathode (flat side) at -X.
//                 In the box the LED looks out of the front wall: rotate([90,0,0]).
//  resistor_axial(style)
//                 "flat":    body along X, both leads bent down into a breadboard,
//                            origin = midpoint between the two holes on the board surface
//                 "upright": as on the box file (RES_H ~ 30 mm): body vertical,
//                            one lead bent back down; origin = first hole
//  Bands for 220 ohm 5 %: red, red, brown, gold.
// =====================================================================

/* [Preview] */
which      = "both";     // [both, led, resistor]
res_style  = "upright";  // [flat, upright]
led_on     = false;
only_group = "all";      // [all, led_body, led_legs, res_body, res_bands, res_leads]

/* [Hidden] */
$fn = 40;

LED_D      = 5.0;     // [m]
LED_FLANGE = [5.8, 1.0];
LED_H      = 8.6;     // [m] flange underside to dome tip
LEG_A      = 20.0;    // [e] anode length (long leg, after trimming)
LEG_K      = 18.0;    // [e] cathode length
LEG_SP     = 2.54;    // [m]

RES_L      = 6.3;     // [m] body length
RES_D      = 2.4;     // [m] body diameter
LEAD_D     = 0.6;
BANDS      = ["#d32f2f", "#d32f2f", "#6d3b17", "#c9a227"];

function led_leg_end(anode = true) = [anode ? LEG_SP / 2 : -LEG_SP / 2, 0, anode ? -LEG_A : -LEG_K];

module grp(g, only) { if (only == "all" || only == g) children(); }

module led_5mm(on = false, only = "all") {
    grp("led_body", only) color(on ? [1, 0.15, 0.1, 0.95] : [0.85, 0.08, 0.08, 0.65]) difference() {
        union() {
            cylinder(d = LED_FLANGE[0], h = LED_FLANGE[1]);
            cylinder(d = LED_D, h = LED_H - LED_D / 2);
            translate([0, 0, LED_H - LED_D / 2]) sphere(d = LED_D);
        }
        translate([-LED_FLANGE[0] / 2 - 1, -5, -1]) cube([1.4, 10, LED_FLANGE[1] + 1]);  // flat = cathode
    }
    if (on) grp("led_body", only) color([1, 0.4, 0.3, 0.25])
        translate([0, 0, LED_H - LED_D / 2]) sphere(d = LED_D + 3);                      // simple glow
    grp("led_legs", only) color("#c0c4c8") {
        translate([LEG_SP / 2 - 0.25, -0.25, -LEG_A]) cube([0.5, 0.5, LEG_A + 1]);
        translate([-LEG_SP / 2 - 0.25, -0.25, -LEG_K]) cube([0.5, 0.5, LEG_K + 1]);
        // small anvil / post inside the dome
        translate([0, 0, 1]) { translate([0.2, -0.3, 0]) cube([1.2, 0.6, 3.5]); translate([-1.4, -0.3, 0]) cube([1.0, 0.6, 2.5]); }
    }
}

module resistor_body(only) {
    grp("res_body", only) color("#d9c39a") rotate([0, 90, 0]) {
        hull() {
            for (z = [0.9, RES_L - 0.9]) translate([0, 0, z]) sphere(d = RES_D);
        }
    }
    for (i = [0:3]) grp(str("res_band", i), only) color(BANDS[i])
        translate([(i < 3 ? 1.5 + i * 0.95 : RES_L - 1.25), 0, 0]) rotate([0, 90, 0])
            cylinder(d = RES_D + 0.08, h = 0.55);
}

module resistor_axial(style = "flat", span = 10.16, lift = 3.0, height = 30, only = "all") {
    if (style == "flat") {
        // body centred over the two holes, leads bent 90 degrees down to the board
        translate([-RES_L / 2, 0, lift]) resistor_body(only);
        grp("res_leads", only) color("#c0c4c8") for (s = [-1, 1]) {
            hull() { translate([s * RES_L / 2, 0, lift]) sphere(d = LEAD_D, $fn = 8);
                     translate([s * span / 2, 0, lift]) sphere(d = LEAD_D, $fn = 8); }
            translate([s * span / 2, 0, -4]) cylinder(d = LEAD_D, h = lift + 4, $fn = 8);
        }
    } else {
        // upright: one lead straight down into the first hole, the other bent over and down
        translate([0, 0, height - RES_L - 4]) rotate([0, -90, 0]) translate([0, 0, 0]) resistor_body(only);
        grp("res_leads", only) color("#c0c4c8") {
            translate([0, 0, -4]) cylinder(d = LEAD_D, h = height - RES_L, $fn = 8);
            hull() { translate([0, 0, height - 4]) sphere(d = LEAD_D, $fn = 8);
                     translate([0, 0, height - 2]) sphere(d = LEAD_D, $fn = 8); }
            hull() { translate([0, 0, height - 2]) sphere(d = LEAD_D, $fn = 8);
                     translate([2.54, 0, height - 2]) sphere(d = LEAD_D, $fn = 8); }
            translate([2.54, 0, -4]) cylinder(d = LEAD_D, h = height + 2, $fn = 8);
        }
    }
}

// ---------------- stand-alone preview
if (which != "resistor") translate([-8, 0, LEG_A]) led_5mm(led_on, only_group);
if (which != "led")      translate([6, 0, 4]) resistor_axial(res_style, only = only_group);
