// =====================================================================
//  Krabička (návrh kolegu) doplnená o:
//   ESP32 DevKitC 38pin, membránovú klávesnicu 4x4, nepájivé pole 830,
//   LED 5 mm, rezistor 220R a servo micro 180°, ktoré otvára veko.
//  Súradnice: X = dĺžka, Y = šírka (0 = predná stena s klávesnicou,
//  W = zadná stena s pántom), Z = výška.
//
//  Náhľad otvárania: View -> Animate (FPS 15, Steps 60),
//  alebo Window -> Customizer a posuvník open_angle.
// =====================================================================
part = "assembly";        // [assembly, box, lid]
open_angle = 90;          // [0:5:120]  uhol veka v náhľade (max. ~120°, potom narazí na držiak serva)
show_parts = true;        // zobraziť modely dielov v náhľade

/* [Box] */
L = 175;      // outer length  = pole 164 + 2x3 vôľa + 2x stena
W = 105;      // outer width   = ESP32 28 + pole 54 + medzery + 2x stena
H = 80;       // body height (without lid) – klávesnica 77 mm na prednej stene
WALL = 2.4;
FLOOR = 2.0;
R_CORNER = 5;

/* [Lid] */
LID_T = 3;
LIP_H = 3;
LIP_T = 1.6;
LIP_GAP = 0.3;

/* [Hinge] */
KN_R = 3.5;
PIN_D = 2.1;
KN_LEN = 12;
KN_GAP = 0.6;
HINGE_X = [30, 95];       // pánty vľavo a v strede; vpravo veko drží servo

/* [Latch & tab] */
SNAP_ENABLE = false;      // západka vypnutá – servo by ju neprekonalo, veko drží servo
SNAP_LEN = 40;
SNAP_R = 0.7;
GROOVE_R = 0.9;
TAB_W = 30;
TAB_D = 6;
TAB_T = 2;

/* [Electronics: breadboard 830] */
BB = [164, 54, 9];                    // drotik-elektro: 164 x 54 x 9 mm
BB_X0 = (L - BB[0]) / 2;
BB_Y0 = W - WALL - 3 - BB[1];         // pri zadnej stene
BB_STOP_H = 4;                        // rohové zarážky
// Rezistor 220R 0,25 W (telo 6,3 x 2,4 mm) zapojený v poli trčí ~ polovicu
// svojej dĺžky s vývodmi (~60 mm) => ~30 mm nad pole. Dupont M-M ~25-30 mm.
RES_H = 30;

/* [Electronics: ESP32 DevKitC 38pin] */
ESP = [55, 28, 1.6];                  // DPS 55 x 28, celkovo 13 mm
ESP_X0 = WALL + 1;                    // USB koniec pri ľavej stene
ESP_Y0 = WALL + 5;
ESP_Z = 30;                           // spodok DPS nad dnom: piny ~8 mm + konektor F ~14 mm + ohyb

/* [Electronics: keypad 4x4 + LED] */
KP = [69, 77];                        // membránová klávesnica (š x v)
KP_X0 = 20;
KP_Z0 = 2;
KP_SLOT = [23, 4];                    // štrbina pre plochý kábel + 8-pin konektor
LED_D = 5.2;
LED_X = 130;
LED_Z = 60;

/* [Servo micro 9g – os hriadeľa = os pántu] */
SV_H = 22.7;      // výška tela (v smere hriadeľa)
SV_L = 22.5;      // dĺžka tela
SV_W = 11.8;      // šírka tela
SV_SHAFT = 5.9;   // os hriadeľa od kratšej strany tela
SV_TAB = 5;       // presah úchytiek
SV_TAB_Z = 4.3;   // úchytky začínajú 4,3 mm pod vrchom tela
SV_TAB_T = 2.5;
SV_HOLE_D = 1.8;
SV_HOLE_SP = 27.8;
HORN_GAP = 6.5;   // vrch tela serva -> plocha ramienka
EAR_T = 3;        // doska veka, ku ktorej sa priskrutkuje ramienko
EAR_R = 7;
ARM_L = 12;       // rameno dosky (smerom dozadu pri zatvorenom veku)

/* [Openings] */
USB_W = 14;
USB_H = 10;
USB_YC = ESP_Y0 + ESP[1]/2;
USB_ZC = FLOOR + ESP_Z + ESP[2] + 1.5;
CABLE_D = 9;                          // prechod kábla serva (prejde aj 3-pin konektor)
CABLE_YC = W - 22;
CABLE_ZC = 60;

/* [Hidden] */
$fn = 64;
BIG = 1000;
AX_Y = W + KN_R + 0.5;
AX_Z = H + LID_T - KN_R;
TOTAL = 3*KN_LEN + 2*KN_GAP;
// servo
EAR_X0 = L + 0.3;
SV_XT  = EAR_X0 + EAR_T + 0.2 + HORN_GAP;    // vrch tela serva
PL_X0  = SV_XT + SV_TAB_Z + SV_TAB_T;         // doska držiaka (úchytky ležia na nej)
SV_ZC  = AX_Z - (SV_L/2 - SV_SHAFT);          // stred tela serva (telo visí nadol)

echo(str("Vonkajsie rozmery krabice: ", L, " x ", W, " x ", H + LID_T,
         " mm, so servom: ", SV_XT + SV_H - 0, " mm na dlzku"));

// ---------- helpers ----------
module rrect(lx, ly, r, h) {
    rr = max(min(r, lx/2 - 0.01, ly/2 - 0.01), 0.01);
    linear_extrude(h)
        translate([rr, rr]) offset(r = rr) square([lx - 2*rr, ly - 2*rr]);
}
module xcyl(x0, x1, y, z, r) {
    translate([x0, y, z]) rotate([0, 90, 0]) cylinder(h = x1 - x0, r = r);
}
module ycyl(x, y0, y1, z, r) {
    translate([x, y0, z]) rotate([-90, 0, 0]) cylinder(h = y1 - y0, r = r);
}
module cube2(p0, p1) { translate(p0) cube(p1 - p0); }

function hs(xc) = xc - TOTAL/2;

// ---------- držiak serva (zvonku na pravej stene, za pántom) ----------
module servo_mount() {
    blk0 = [L - 1, W - 15, AX_Z - 24];
    blk1 = [PL_X0 + 3, W - 7, H];
    difference() {
        union() {
            // nosník + 45° podpera k pravej stene (tlačí sa bez podpier)
            hull() {
                cube2(blk0, blk1);
                cube2([L - 1, W - 15, blk0[2] - 20], [L, W - 7, blk0[2] - 19.99]);
            }
            // spodná polica pod doskou serva (pod rozsahom ramienka a úchytiek)
            hull() {
                cube2([L - 1, W - 15, AX_Z - 24], [PL_X0 + 3, AX_Y + 8, AX_Z - 22]);
                cube2([L - 1, W - 15, blk0[2] - 20], [L, W - 7, blk0[2] - 19.99]);
            }
            // doska pre úchytky serva
            cube2([PL_X0, W - 15, AX_Z - 24], [PL_X0 + 3, AX_Y + 8, AX_Z + 13]);
        }
        // otvor pre telo serva
        cube2([PL_X0 - 1, AX_Y - SV_W/2 - 0.3, AX_Z - (SV_L - SV_SHAFT) - 0.3],
              [PL_X0 + 4, AX_Y + SV_W/2 + 0.3, AX_Z + SV_SHAFT + 0.3]);
        // otvory pre skrutky úchytiek
        for (dz = [-SV_HOLE_SP/2, SV_HOLE_SP/2])
            xcyl(PL_X0 - 1, PL_X0 + 4, AX_Y, SV_ZC + dz, SV_HOLE_D/2);
    }
}

// ---------- box ----------
module box() {
    difference() {
        union() {
            difference() {
                rrect(L, W, R_CORNER, H);
                translate([WALL, WALL, FLOOR])
                    rrect(L - 2*WALL, W - 2*WALL, R_CORNER - WALL, H);
            }
            // knuckles with 45° gusset
            for (xc = HINGE_X) for (x0 = [hs(xc), hs(xc) + 2*(KN_LEN + KN_GAP)])
                hull() {
                    xcyl(x0, x0 + KN_LEN, AX_Y, AX_Z, KN_R);
                    cube2([x0, W - 1, AX_Z - KN_R - (AX_Y - W) - 2], [x0 + KN_LEN, W, H - 1]);
                }
            // podpery ESP32 pod kratšími stranami DPS (medzi radmi pinov)
            for (sx = [ESP_X0, ESP_X0 + ESP[0] - 4])
                cube2([sx, ESP_Y0 + 5, FLOOR - 0.01], [sx + 4, ESP_Y0 + ESP[1] - 5, FLOOR + ESP_Z]);
            // zarážka na strane antény
            cube2([ESP_X0 + ESP[0] + 0.3, ESP_Y0 + 5, FLOOR - 0.01],
                  [ESP_X0 + ESP[0] + 2.3, ESP_Y0 + ESP[1] - 5, FLOOR + ESP_Z + ESP[2] + 3]);
            // rohové zarážky nepájivého poľa
            for (cx = [0, 1], cy = [0, 1])
                translate([BB_X0 - 0.3 + cx*(BB[0] + 0.6), BB_Y0 - 0.3 + cy*(BB[1] + 0.6), FLOOR - 0.01])
                    mirror([cx, 0, 0]) mirror([0, cy, 0])
                        difference() {
                            translate([-2, -2, 0]) cube([10, 10, BB_STOP_H]);
                            cube([10, 10, BB_STOP_H + 1]);
                        }
        }
        // clear the closed lid volume
        cube2([-BIG, -BIG, H], [BIG, W + 0.4, BIG]);
        // pin hole
        xcyl(-1, L + 1, AX_Y, AX_Z, PIN_D/2);
        // snap groove
        if (SNAP_ENABLE)
            xcyl(L/2 - SNAP_LEN/2 - 2, L/2 + SNAP_LEN/2 + 2, WALL, H - LIP_H/2, GROOVE_R);
        // micro USB ESP32 (ľavá stena)
        cube2([-1, USB_YC - USB_W/2, USB_ZC - USB_H/2], [WALL + 1, USB_YC + USB_W/2, USB_ZC + USB_H/2]);
        // kábel serva (pravá stena)
        xcyl(L - WALL - 1, L + 1, CABLE_YC, CABLE_ZC, CABLE_D/2);
        // klávesnica: plytké lôžko na prednej stene
        cube2([KP_X0 - 0.5, -1, KP_Z0 - 0.5], [KP_X0 + KP[0] + 0.5, 0.5, KP_Z0 + KP[1] + 0.5]);
        // štrbina pre plochý kábel klávesnice (schovaná pod klávesnicou)
        cube2([KP_X0 + KP[0]/2 - KP_SLOT[0]/2, -1, FLOOR + 3],
              [KP_X0 + KP[0]/2 + KP_SLOT[0]/2, WALL + 1, FLOOR + 3 + KP_SLOT[1]]);
        // LED 5 mm + lôžko pre okraj zvnútra
        ycyl(LED_X, -1, WALL + 1, LED_Z, LED_D/2);
        ycyl(LED_X, WALL - 1, WALL + 1, LED_Z, 3.1);
    }
    servo_mount();
}

// ---------- lid (in closed position) ----------
module lid() {
    o = WALL + LIP_GAP;
    difference() {
        union() {
            translate([0, 0, H]) rrect(L, W, R_CORNER, LID_T);
            for (xc = HINGE_X) {
                x0 = hs(xc) + KN_LEN + KN_GAP;
                hull() {
                    xcyl(x0, x0 + KN_LEN, AX_Y, AX_Z, KN_R);
                    cube2([x0, W - 4, H], [x0 + KN_LEN, W - 2, H + LID_T]);
                }
            }
            // pravý koniec: kĺb veka + doska pre ramienko serva
            hull() {
                xcyl(L - KN_LEN, L, AX_Y, AX_Z, KN_R);
                cube2([L - KN_LEN, W - 4, H], [L - 1.5, W - 2, H + LID_T]);
            }
            // (zhora zarovnané s vekom, aby sa dalo tlačiť naplocho)
            intersection() {
                union() {
                    hull() {
                        xcyl(L - 0.01, L, AX_Y, AX_Z, KN_R);
                        xcyl(EAR_X0, EAR_X0 + EAR_T, AX_Y, AX_Z, EAR_R);
                    }
                    hull() {
                        xcyl(EAR_X0, EAR_X0 + EAR_T, AX_Y, AX_Z, EAR_R);
                        xcyl(EAR_X0, EAR_X0 + EAR_T, AX_Y + ARM_L, AX_Z, 4);
                    }
                }
                cube2([L - 1, 0, 0], [BIG, BIG, H + LID_T]);
            }
        }
        cube2([-BIG, W - 4.5, -BIG], [L, W + 1.0, H]);   // nič z veka pod H pri zadnej stene
        xcyl(-1, L, AX_Y, AX_Z, PIN_D/2);
        // prístup ku skrutke ramienka (stred hriadeľa)
        xcyl(EAR_X0 - 1, EAR_X0 + EAR_T + 1, AX_Y, AX_Z, 3);
    }
    // locating lip (front + sides only)
    difference() {
        translate([o, o, H - LIP_H]) difference() {
            rrect(L - 2*o, W - 2*o, R_CORNER - o, LIP_H);
            translate([LIP_T, LIP_T, -1])
                rrect(L - 2*(o + LIP_T), W - 2*(o + LIP_T), R_CORNER - o - LIP_T, LIP_H + 2);
        }
        cube2([-BIG, W - o - LIP_T - 0.5, -BIG], [BIG, BIG, BIG]);
    }
    // snap bump
    if (SNAP_ENABLE)
        xcyl(L/2 - SNAP_LEN/2, L/2 + SNAP_LEN/2, o, H - LIP_H/2, SNAP_R);
    // finger tab
    cube2([L/2 - TAB_W/2, -TAB_D, H + LID_T - TAB_T], [L/2 + TAB_W/2, 1, H + LID_T]);
}

module lid_open(a) {
    translate([0, AX_Y, AX_Z]) rotate([-a, 0, 0]) translate([0, -AX_Y, -AX_Z]) children();
}

// ---------- modely dielov len na kontrolu (netlačia sa) ----------
module parts_preview(a) {
    color("white", 0.9) translate([BB_X0, BB_Y0, FLOOR]) cube(BB);
    color("darkred") translate([BB_X0 + 60, BB_Y0 + 20, FLOOR + BB[2]]) cube([2.4, 6.3, RES_H]);
    color("teal") translate([ESP_X0, ESP_Y0, FLOOR + ESP_Z]) cube(ESP);
    color("black") for (dy = [1, ESP[1] - 3.5])
        translate([ESP_X0 + 4, ESP_Y0 + dy, FLOOR + ESP_Z - 8.5]) cube([47, 2.5, 8.5]);
    color("silver") translate([ESP_X0 - 1, USB_YC - 4, FLOOR + ESP_Z + ESP[2]]) cube([5, 8, 3]);
    color("dimgray") translate([KP_X0, -0.8, KP_Z0]) cube([KP[0], 0.8, KP[1]]);
    color("red") ycyl(LED_X, WALL - 8, WALL + 1, LED_Z, 2.5);
    // servo
    color("blue") {
        cube2([SV_XT, AX_Y - SV_W/2, AX_Z - (SV_L - SV_SHAFT)], [SV_XT + SV_H, AX_Y + SV_W/2, AX_Z + SV_SHAFT]);
        cube2([SV_XT + SV_TAB_Z, AX_Y - SV_W/2, SV_ZC - SV_L/2 - SV_TAB],
              [SV_XT + SV_TAB_Z + SV_TAB_T, AX_Y + SV_W/2, SV_ZC + SV_L/2 + SV_TAB]);
    }
    color("white") lid_open(a) {
        xcyl(EAR_X0 + EAR_T, SV_XT, AX_Y, AX_Z, 3.5);
        hull() { xcyl(EAR_X0 + EAR_T, EAR_X0 + EAR_T + 1.5, AX_Y, AX_Z, 3.5);
                 xcyl(EAR_X0 + EAR_T, EAR_X0 + EAR_T + 1.5, AX_Y + 15, AX_Z, 2); }
    }
}

// ---------- output ----------
// pri animácii (View -> Animate) sa veko plynulo otvára a zatvára 0° -> 90° -> 0°
ang = ($t > 0) ? 90 * (0.5 - 0.5 * cos(360 * $t)) : open_angle;

if (part == "box") box();
else if (part == "lid")   // flipped: top face on the bed
    translate([0, 0, H + LID_T]) rotate([180, 0, 0]) lid();
else if (part == "assembly") {
    color("SteelBlue") box();
    color("LightSkyBlue") lid_open(ang) lid();
    if (show_parts) parts_preview(ang);
}
