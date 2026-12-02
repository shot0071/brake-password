// Export helper for the web viewer: one piece / one colour group per run.
include <../../hardware/enclosure/krabicka_detail.scad>
part  = "none";          // switch off the normal output of the included file
piece = "box";           // box, lid, esp, bb, res, led, kp, servo, horn, anchors
g     = "all";

M_SERVO = [[0, 0, -1, SV_XT], [0, -1, 0, AX_Y], [-1, 0, 0, AX_Z], [0, 0, 0, 1]];
ESP_O = [ESP_X0, ESP_Y0, FLOOR + ESP_Z];
BB_O  = [BB_X0, BB_Y0, FLOOR];
LED_O = [LED_X, WALL + 0.5, LED_Z];

if (piece == "box") box();
if (piece == "lid") lid();
if (piece == "esp") translate(ESP_O) esp32_devkitc(dupont = true, only = g);
if (piece == "bb")  translate(BB_O) breadboard_830(only = g);
if (piece == "res") translate(BB_O + bb_hole("d", 25)) resistor_axial("upright", height = RES_H, only = g);
if (piece == "led") translate(LED_O) rotate([90, 0, 0]) led_5mm(on = false, only = g);
if (piece == "kp")  translate([KP_X0, 0, KP_Z0]) keypad_4x4(ribbon_len = 0, only = g);
if (piece == "servo") multmatrix(M_SERVO) servo_sg90(horn_angle = -90, cable = true, cable_len = 3, only = g);

function j(p) = str("[", p[0], ",", p[1], ",", p[2], "]");
if (piece == "anchors") {
    for (n = ["IO13","IO14","IO27","IO26","IO25","IO33","IO32","IO23","IO18","IO21","5V","GND"])
        echo(str("A|esp_", n, "|", j(ESP_O + esp32_pin(n) + [0, 0, -8.5])));
    echo(str("A|bb_a25|", j(BB_O + bb_hole("a", 25))));
    echo(str("A|bb_b26|", j(BB_O + bb_hole("b", 26))));
    echo(str("A|bb_c26|", j(BB_O + bb_hole("c", 26))));
    for (k = [0, 3, 46, 49]) for (s = ["+", "-"]) for (side = [0, 1])
        echo(str("A|rail_", side, s == "+" ? "p" : "m", k, "|", j(BB_O + bb_rail(s, side, k))));
    echo(str("A|led_a|", j(LED_O + [1.27, 20, 0])));
    echo(str("A|led_k|", j(LED_O + [-1.27, 18, 0])));
    echo(str("A|servo_cable|", j(multmatrix_pt(M_SERVO, [-5.9 + 22.5 + 3, 0, -22.7 + 3]))));
    echo(str("A|cable_hole|", j([L - WALL, CABLE_YC, CABLE_ZC])));
    echo(str("A|kp_slot|", j([KP_X0 + KP[0] / 2, WALL, FLOOR + 3 + KP_SLOT[1] / 2])));
    echo(str("A|axis|", j([0, AX_Y, AX_Z])));
    echo(str("A|dims|", j([L, W, H])));
    echo(str("A|kp|", j([KP_X0, KP_Z0, 0])));
}
function multmatrix_pt(m, p) = [for (r = [0:2]) m[r][0] * p[0] + m[r][1] * p[1] + m[r][2] * p[2] + m[r][3]];
