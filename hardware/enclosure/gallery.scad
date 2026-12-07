// Gallery of all HackLock preview parts (render only)
use <../parts/esp32_devkitc.scad>
use <../parts/servo_sg90.scad>
use <../parts/keypad_4x4.scad>
use <../parts/breadboard_830.scad>
use <../parts/led_resistor.scad>
translate([0, 0, 0])      breadboard_830();
translate([10, 70, 9])    esp32_devkitc();
translate([85, 75, 32])   servo_sg90(horn_angle = 30, cable_len = 35);
translate([175, 0, 0])    keypad_4x4_flat(ribbon_len = 40);
translate([140, 92, 20])  led_5mm(on = true);
translate([150, 92, 4])   resistor_axial("flat");
