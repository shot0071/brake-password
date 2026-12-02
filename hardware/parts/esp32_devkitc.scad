// =====================================================================
//  ESP32-DevKitC (38 pin, ESP32-WROOM-32) - recognisable preview model
//  HackLock / STHDF 2026/27. Preview only, not for printing.
//
//  Local frame (matches the box file: translate([ESP_X0, ESP_Y0, FLOOR + ESP_Z])):
//    origin = bottom face of the PCB, corner at the USB end, J3 side
//    X = along the board, 0 = micro-USB end, BOARD.x = antenna end
//    Y = across the board, 0 = J3 header (GND, IO23 ...), BOARD.y = J2 header (3V3, EN ...)
//    Z = up, 0 = bottom of the PCB; header pins point DOWN (as in the box)
//
//  Header pin-out from the Espressif ESP32-DevKitC V4 guide (pin 1 = antenna end).
//  Measured values are marked [m], estimated values [e] - check with calipers.
//
//  Usage:  use <parts/esp32_devkitc.scad>
//          esp32_devkitc();                     // whole board
//          esp32_devkitc(dupont = true);        // with female Dupont housings on the pins
//          esp32_devkitc(only = "pcb");         // one colour group, for STL export to the web
//          esp32_pin(name = "IO18");            // [x, y, z] of the pin tip, for wires
// =====================================================================

/* [Preview] */
show_dupont = false;
only_group  = "all";   // [all, pcb, module, antenna, shield, cantext, headers, pins, usb, buttons, chips, pled, smd, silk, dupont]

/* [Hidden] */
$fn = 24;

BOARD      = [55, 28, 1.6];   // [e] DevKitC clones are 54.4-55 x 27.9-28 mm
PITCH      = 2.54;            // [m] standard header pitch
ROW_GAP    = 25.4;            // [e] distance between the two header rows (1 inch)
ROW_Y      = [(BOARD[1] - ROW_GAP) / 2, (BOARD[1] + ROW_GAP) / 2];   // J3, J2
PIN1_X     = 50.2;            // [e] X of pin 1 (antenna end); pin 19 is 18 * PITCH closer to USB
PIN_BELOW  = 8.5;             // [e] pin length below the PCB (plastic 2.5 + 6)
PIN_ABOVE  = 1.2;             // solder joint above the PCB
PLASTIC_H  = 2.5;

MOD        = [25.5, 18, 0.8]; // [m] ESP32-WROOM-32 datasheet: 18 x 25.5 x 3.1 mm
MOD_X0     = BOARD[0] - MOD[0];
MOD_Y0     = (BOARD[1] - MOD[1]) / 2;
SHIELD     = [17.6, 16.0, 2.3];   // [e] metal can, leaves ~6.5 mm of antenna free

HEADER_COL = "#d8b52a";       // yellow headers, like the board on the team photo
PCB_COL    = "#16181d";

J3 = ["GND","IO23","IO22","TX","RX","IO21","GND","IO19","IO18","IO5",
      "IO17","IO16","IO4","IO0","IO2","IO15","D1","D0","CLK"];
J2 = ["3V3","EN","VP","VN","IO34","IO35","IO32","IO33","IO25","IO26",
      "IO27","IO14","IO12","GND","IO13","D2","D3","CMD","5V"];

// pins used by HackLock (highlighted on the silkscreen, used later for wires)
USED = ["IO13","IO14","IO27","IO26","IO25","IO33","IO32","IO23","IO18","IO21","5V","GND"];

function pin_x(n)        = PIN1_X - (n - 1) * PITCH;          // n = 1..19
function idx(list, name) = search([name], list)[0];
function in_list(l, s)   = is_num(search([s], l)[0]);

// [x, y, z] of the pin tip below the board (first match; GND exists on both rows)
function esp32_pin(name) =
    let(a = idx(J2, name), b = idx(J3, name))
    is_num(a) ? [pin_x(a + 1), ROW_Y[1], -PIN_BELOW]
              : [pin_x(b + 1), ROW_Y[0], -PIN_BELOW];

module grp(g, only) { if (only == "all" || only == g) children(); }

module esp32_devkitc(dupont = false, only = "all") {
    // ---------------- PCB with notches near the antenna
    grp("pcb", only) color(PCB_COL) difference() {
        cube(BOARD);
        for (y = [-1, BOARD[1] - 1]) translate([BOARD[0] - 3, y, -1]) cube([4, 2, 4]);  // corner relief
    }
    // gold pads around every pin
    grp("pins", only) color("gold")
        for (r = ROW_Y, n = [1:19]) translate([pin_x(n), r, BOARD[2]]) cylinder(d = 1.7, h = 0.04);

    // ---------------- ESP32-WROOM-32 module
    translate([MOD_X0, MOD_Y0, BOARD[2]]) {
        grp("module", only) color("#1f2a44") cube(MOD);
        // metal shield can (USB side of the module)
        grp("shield", only) color("#c9ccd1")
            translate([0.9, (MOD[1] - SHIELD[1]) / 2, MOD[2]]) cube(SHIELD);
        grp("cantext", only) color("#3b3f45")
            translate([0.9 + SHIELD[0] / 2, MOD[1] / 2, MOD[2] + SHIELD[2]])
                linear_extrude(0.05) rotate(90) {
                    translate([0, 2.2]) text("ESP32-WROOM-32", size = 1.25, font = "Liberation Sans:style=Bold",
                                                halign = "center", valign = "center");
                    translate([0, -0.6]) text("Espressif", size = 1.0, font = "Liberation Sans",
                                                halign = "center", valign = "center");
                }
        // meander PCB antenna on the free end
        grp("antenna", only) color("gold") translate([MOD[0] - 5.6, 1.5, MOD[2]]) linear_extrude(0.04) antenna_trace();
    }

    // ---------------- micro-USB (overhangs the board edge a little)
    grp("usb", only) color("#b9bcc2") translate([-0.8, BOARD[1] / 2 - 3.75, BOARD[2]]) difference() {
        cube([5.6, 7.5, 2.6]);
        translate([-0.1, 0.9, 0.5]) cube([2.5, 5.7, 1.4]);
    }

    // ---------------- small components on top (one colour group each, for web export)
    translate([0, 0, BOARD[2]]) {
        // EN and BOOT buttons on both sides of the USB
        for (y = [4.2, BOARD[1] - 4.2 - 3]) {
            grp("buttons", only) color("#d7d7d7") translate([1.2, y, 0]) cube([4.2, 3, 1.4]);
            grp("chips", only)   color("#2b2b2b") translate([3.3, y + 1.5, 1.4]) cylinder(d = 1.8, h = 0.6);
        }
        grp("chips", only) color("#222") {
            translate([9, 14.5, 0]) cube([5, 5, 0.9]);                          // CP2102 USB-UART bridge
            translate([17.5, 15.5, 0]) cube([6.5, 3.5, 1.6]);                   // AMS1117 3.3 V regulator
            for (y = [6.0, 12.0]) translate([22.0, y, 0]) cube([2.9, 1.6, 1.0]); // auto-reset transistors
        }
        grp("usb", only)   color("#c9ccd1") translate([18.1, 19.0, 0]) cube([5.3, 1.4, 0.3]);   // regulator tab
        grp("pled", only)  color("red")     translate([7.4, 8.6, 0]) cube([1.6, 0.8, 0.5]);    // power LED
        grp("smd", only)   color("#a07a50") for (p = [[15.5, 12.4], [26.3, 9.0], [15.8, 21.0], [26.0, 18.5], [10.0, 12.0]])
            translate([p[0], p[1], 0]) cube([1.6, 0.8, 0.5]);
    }

    // ---------------- silkscreen: pin names, highlight the pins HackLock uses
    grp("silk", only) color("white") translate([0, 0, BOARD[2]]) linear_extrude(0.05) {
        for (n = [1:19]) {
            pin_label(J3[n - 1], [pin_x(n), ROW_Y[0] + 1.15],  90);   // reads towards the centre
            pin_label(J2[n - 1], [pin_x(n), ROW_Y[1] - 1.15], -90);
        }
        translate([16, 9.6]) text("ESP32-DevKitC", size = 1.2, font = "Liberation Sans:style=Bold",
                                  halign = "center", valign = "center");
        translate([6.0, BOARD[1] - 6.0]) text("EN",   size = 0.8, font = "Liberation Sans", valign = "center");
        translate([6.0, 5.7])            text("BOOT", size = 0.8, font = "Liberation Sans", valign = "center");
    }

    // ---------------- headers below the PCB (plastic strip + square pins)
    for (r = ROW_Y) {
        grp("headers", only) color(HEADER_COL)
            translate([pin_x(19) - PITCH / 2, r - PITCH / 2, -PLASTIC_H]) cube([19 * PITCH, PITCH, PLASTIC_H]);
        grp("pins", only) color("gold") for (n = [1:19])
            translate([pin_x(n) - 0.32, r - 0.32, -PIN_BELOW]) cube([0.64, 0.64, PIN_BELOW + BOARD[2] + PIN_ABOVE]);
    }

    // ---------------- optional female Dupont housings on the pins HackLock uses
    if (dupont) grp("dupont", only) color("#111")
        for (name = USED) if (name != "GND" || true) {
            p = esp32_pin(name);
            translate([p[0] - 1.25, p[1] - 1.25, -PLASTIC_H - 14.5]) cube([2.5, 2.5, 14]);
        }
}

module pin_label(s, at, rot, right = false) {
    used = in_list(USED, s);
    translate(at) rotate(rot)
        text(s, size = 0.75, font = used ? "Liberation Sans:style=Bold" : "Liberation Sans",
             halign = right ? "right" : "left", valign = "center");
}

module antenna_trace() {
    w = 0.35; h = 15.0;
    for (i = [0:4]) {
        translate([i * 1.1, 0]) square([w, h]);
        translate([i * 1.1, (i % 2 == 0) ? h - w : 0]) square([1.1 + w, w]);
    }
}

// ---------------- stand-alone preview
esp32_devkitc(dupont = show_dupont, only = only_group);
