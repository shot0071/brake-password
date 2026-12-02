// =====================================================================
//  HackLock enclosure WITH detailed part models (preview only).
//
//  This file does not copy the enclosure: it includes the colleague's
//  krabicka_kolega.scad unchanged and only replaces its parts_preview()
//  module with the detailed models from ../parts/. When the enclosure
//  file changes, this preview follows automatically, as long as the
//  names it uses (BB_X0, ESP_X0, KP_X0, LED_X, SV_XT, AX_Y, ...) stay.
//
//  Open this file in OpenSCAD instead of krabicka_kolega.scad to see the
//  box with recognisable parts. Printing still uses krabicka_kolega.scad.
// =====================================================================
include <krabicka_kolega.scad>
use <../parts/esp32_devkitc.scad>
use <../parts/servo_sg90.scad>
use <../parts/keypad_4x4.scad>
use <../parts/breadboard_830.scad>
use <../parts/led_resistor.scad>

// The later definition wins in OpenSCAD, so the assembly in the included
// file now draws these parts instead of the plain blocks.
module parts_preview(a) {
    translate([BB_X0, BB_Y0, FLOOR]) breadboard_830();
    // 220 R resistor standing in the breadboard (RES_H), 5 mm LED in the front wall
    translate([BB_X0, BB_Y0, FLOOR] + bb_hole("d", 25)) resistor_axial("upright", height = RES_H);
    translate([LED_X, WALL + 0.5, LED_Z]) rotate([90, 0, 0]) led_5mm(on = false);
    translate([ESP_X0, ESP_Y0, FLOOR + ESP_Z]) esp32_devkitc(dupont = true);
    translate([KP_X0, 0, KP_Z0]) keypad_4x4(ribbon_len = 0);
    // servo: shaft on the hinge axis pointing at the lid (-X), body hanging down (-Z)
    // local X -> -Z, local Y -> -Y, local Z -> -X
    multmatrix([[0, 0, -1, SV_XT], [0, -1, 0, AX_Y], [-1, 0, 0, AX_Z], [0, 0, 0, 1]])
        servo_sg90(horn_angle = -90 + a, cable = true, cable_len = 12);
}
