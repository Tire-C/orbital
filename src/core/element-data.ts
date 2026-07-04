import type { ElementData, StandardState } from './types';

/**
 * Extended physical properties for the 118 elements (index = Z - 1).
 * Source: Periodic-Table-JSON (github.com/Bowserinator/Periodic-Table-JSON),
 * compiled from Wikipedia / CRC Handbook. Values are facts, not covered by the
 * project license. Missing values (mainly superheavy elements) are null.
 * - meltK / boilK: kelvin. density: g/cm3 (solids/liquids) or g/L (gases).
 * - ionizationFirst / electronAffinity: kJ/mol. discovery: year or discoverer.
 */
function d(
  state: StandardState | null,
  meltK: number | null,
  boilK: number | null,
  density: number | null,
  ionizationFirst: number | null,
  electronAffinity: number | null,
  discovery: string | null
): ElementData {
  return { state, meltK, boilK, density, ionizationFirst, electronAffinity, discovery };
}

export const ELEMENT_DATA: ReadonlyArray<ElementData> = [
  d('gas', 13.99, 20.271, 0.08988, 1312, 72.769, "Henry Cavendish"), // 1 H
  d('gas', 0.95, 4.222, 0.1786, 2372.3, -48, "Pierre Janssen"), // 2 He
  d('solid', 453.65, 1603, 0.534, 520.2, 59.6326, "Johan August Arfwedson"), // 3 Li
  d('solid', 1560, 2742, 1.85, 899.5, -48, "Louis Nicolas Vauquelin"), // 4 Be
  d('solid', 2349, 4200, 2.08, 800.6, 26.989, "Joseph Louis Gay-Lussac"), // 5 B
  d('solid', null, null, 1.821, 1086.5, 121.7763, "Ancient Egypt"), // 6 C
  d('gas', 63.15, 77.355, 1.251, 1402.3, -6.8, "Daniel Rutherford"), // 7 N
  d('gas', 54.36, 90.188, 1.429, 1313.9, 140.976, "Carl Wilhelm Scheele"), // 8 O
  d('gas', 53.48, 85.03, 1.696, 1681, 328.1649, "André-Marie Ampère"), // 9 F
  d('gas', 24.56, 27.104, 0.9002, 2080.7, -116, "Morris Travers"), // 10 Ne
  d('solid', 370.944, 1156.09, 0.968, 495.8, 52.867, "Humphry Davy"), // 11 Na
  d('solid', 923, 1363, 1.738, 737.7, -40, "Joseph Black"), // 12 Mg
  d('solid', 933.47, 2743, 2.7, 577.5, 41.762, null), // 13 Al
  d('solid', 1687, 3538, 2.329, 786.5, 134.0684, "Jöns Jacob Berzelius"), // 14 Si
  d('solid', null, null, 1.823, 1011.8, 72.037, "Hennig Brand"), // 15 P
  d('solid', 388.36, 717.8, 2.07, 999.6, 200.4101, "Ancient china"), // 16 S
  d('gas', 171.6, 239.11, 3.2, 1251.2, 348.575, "Carl Wilhelm Scheele"), // 17 Cl
  d('gas', 83.81, 87.302, 1.784, 1520.6, -96, "Lord Rayleigh"), // 18 Ar
  d('solid', 336.7, 1032, 0.862, 418.8, 48.383, "Humphry Davy"), // 19 K
  d('solid', 1115, 1757, 1.55, 589.8, 2.37, "Humphry Davy"), // 20 Ca
  d('solid', 1814, 3109, 2.985, 633.1, 18, "Lars Fredrik Nilson"), // 21 Sc
  d('solid', 1941, 3560, 4.506, 658.8, 7.289, "William Gregor"), // 22 Ti
  d('solid', 2183, 3680, 6, 650.9, 50.911, "Andrés Manuel del Río"), // 23 V
  d('solid', 2180, 2944, 7.19, 652.9, 65.21, "Louis Nicolas Vauquelin"), // 24 Cr
  d('solid', 1519, 2334, 7.21, 717.3, -50, "Torbern Olof Bergman"), // 25 Mn
  d('solid', 1811, 3134, 7.874, 762.5, 14.785, "5000 BC"), // 26 Fe
  d('solid', 1768, 3200, 8.9, 760.4, 63.898, "Georg Brandt"), // 27 Co
  d('solid', 1728, 3003, 8.908, 737.1, 111.65, "Axel Fredrik Cronstedt"), // 28 Ni
  d('solid', 1357.77, 2835, 8.96, 745.5, 119.235, "Middle East"), // 29 Cu
  d('solid', 692.68, 1180, 7.14, 906.4, -58, "India"), // 30 Zn
  d('solid', 302.9146, 2673, 5.91, 578.8, 41, "Lecoq de Boisbaudran"), // 31 Ga
  d('solid', 1211.4, 3106, 5.323, 762, 118.9352, "Clemens Winkler"), // 32 Ge
  d('solid', null, null, 5.727, 947, 77.65, "Bronze Age"), // 33 As
  d('solid', 494, 958, 4.81, 941, 194.9587, "Jöns Jakob Berzelius"), // 34 Se
  d('liquid', 265.8, 332, 3.1028, 1139.9, 324.537, "Antoine Jérôme Balard"), // 35 Br
  d('gas', 115.78, 119.93, 3.749, 1350.8, -96, "William Ramsay"), // 36 Kr
  d('solid', 312.45, 961, 1.532, 403, 46.884, "Robert Bunsen"), // 37 Rb
  d('solid', 1050, 1650, 2.64, 549.5, 5.023, "William Cruickshank (chemist)"), // 38 Sr
  d('solid', 1799, 3203, 4.472, 600, 29.6, "Johan Gadolin"), // 39 Y
  d('solid', 2128, 4650, 6.52, 640.1, 41.806, "Martin Heinrich Klaproth"), // 40 Zr
  d('solid', 2750, 5017, 8.57, 652.1, 88.516, "Charles Hatchett"), // 41 Nb
  d('solid', 2896, 4912, 10.28, 684.3, 72.1, "Carl Wilhelm Scheele"), // 42 Mo
  d('solid', 2430, 4538, 11, 702, 53, "Emilio Segrè"), // 43 Tc
  d('solid', 2607, 4423, 12.45, 710.2, 100.96, "Karl Ernst Claus"), // 44 Ru
  d('solid', 2237, 3968, 12.41, 719.7, 110.27, "William Hyde Wollaston"), // 45 Rh
  d('solid', 1828.05, 3236, 12.023, 804.4, 54.24, "William Hyde Wollaston"), // 46 Pd
  d('solid', 1234.93, 2435, 10.49, 731, 125.862, "unknown, before 5000 BC"), // 47 Ag
  d('solid', 594.22, 1040, 8.65, 867.8, -68, "Karl Samuel Leberecht Hermann"), // 48 Cd
  d('solid', 429.7485, 2345, 7.31, 558.3, 37.043, "Ferdinand Reich"), // 49 In
  d('solid', 505.08, 2875, 7.365, 708.6, 107.2984, "unknown, before 3500 BC"), // 50 Sn
  d('solid', 903.78, 1908, 6.697, 834, 101.059, "unknown, before 3000 BC"), // 51 Sb
  d('solid', 722.66, 1261, 6.24, 869.3, 190.161, "Franz-Joseph Müller von Reichenstein"), // 52 Te
  d('solid', 386.85, 457.4, 4.933, 1008.4, 295.1531, "Bernard Courtois"), // 53 I
  d('gas', 161.4, 165.051, 5.894, 1170.4, -77, "William Ramsay"), // 54 Xe
  d('solid', 301.7, 944, 1.93, 375.7, 45.505, "Robert Bunsen"), // 55 Cs
  d('solid', 1000, 2118, 3.51, 502.9, 13.954, "Carl Wilhelm Scheele"), // 56 Ba
  d('solid', 1193, 3737, 6.162, 538.1, 53, "Carl Gustaf Mosander"), // 57 La
  d('solid', 1068, 3716, 6.77, 534.4, 55, "Martin Heinrich Klaproth"), // 58 Ce
  d('solid', 1208, 3403, 6.77, 527, 93, "Carl Auer von Welsbach"), // 59 Pr
  d('solid', 1297, 3347, 7.01, 533.1, 184.87, "Carl Auer von Welsbach"), // 60 Nd
  d('solid', 1315, 3273, 7.26, 540, 12.45, "Chien Shiung Wu"), // 61 Pm
  d('solid', 1345, 2173, 7.52, 544.5, 15.63, "Lecoq de Boisbaudran"), // 62 Sm
  d('solid', 1099, 1802, 5.264, 547.1, 11.2, "Eugène-Anatole Demarçay"), // 63 Eu
  d('solid', 1585, 3273, 7.9, 593.4, 13.22, "Jean Charles Galissard de Marignac"), // 64 Gd
  d('solid', 1629, 3396, 8.23, 565.8, 112.4, "Carl Gustaf Mosander"), // 65 Tb
  d('solid', 1680, 2840, 8.54, 573, 33.96, "Lecoq de Boisbaudran"), // 66 Dy
  d('solid', 1734, 2873, 8.79, 581, 32.61, "Marc Delafontaine"), // 67 Ho
  d('solid', 1802, 3141, 9.066, 589.3, 30.1, "Carl Gustaf Mosander"), // 68 Er
  d('solid', 1818, 2223, 9.32, 596.7, 99, "Per Teodor Cleve"), // 69 Tm
  d('solid', 1097, 1469, 6.9, 603.4, -1.93, "Jean Charles Galissard de Marignac"), // 70 Yb
  d('solid', 1925, 3675, 9.841, 523.5, 33.4, "Georges Urbain"), // 71 Lu
  d('solid', 2506, 4876, 13.31, 658.5, 17.18, "Dirk Coster"), // 72 Hf
  d('solid', 3290, 5731, 16.69, 761, 31, "Anders Gustaf Ekeberg"), // 73 Ta
  d('solid', 3695, 6203, 19.25, 770, 78.76, "Carl Wilhelm Scheele"), // 74 W
  d('solid', 3459, 5869, 21.02, 760, 5.8273, "Masataka Ogawa"), // 75 Re
  d('solid', 3306, 5285, 22.59, 840, 103.99, "Smithson Tennant"), // 76 Os
  d('solid', 2719, 4403, 22.56, 880, 150.94, "Smithson Tennant"), // 77 Ir
  d('solid', 2041.4, 4098, 21.45, 870, 205.041, "Antonio de Ulloa"), // 78 Pt
  d('solid', 1337.33, 3243, 19.3, 890.1, 222.747, "Middle East"), // 79 Au
  d('liquid', 234.321, 629.88, 13.534, 1007.1, -48, "unknown, before 2000 BCE"), // 80 Hg
  d('solid', 577, 1746, 11.85, 589.4, 36.4, "William Crookes"), // 81 Tl
  d('solid', 600.61, 2022, 11.34, 715.6, 34.4204, "Middle East"), // 82 Pb
  d('solid', 544.7, 1837, 9.78, 703, 90.924, "Claude François Geoffroy"), // 83 Bi
  d('solid', 527, 1235, 9.196, 812.1, 136, "Pierre Curie"), // 84 Po
  d('solid', 575, 610, 6.35, 899.003, 233, "Dale R. Corson"), // 85 At
  d('gas', 202, 211.5, 9.73, 1037, -68, "Friedrich Ernst Dorn"), // 86 Rn
  d('solid', 300, 950, 1.87, 380, 46.89, "Marguerite Perey"), // 87 Fr
  d('solid', 1233, 2010, 5.5, 509.3, 9.6485, "Pierre Curie"), // 88 Ra
  d('solid', 1500, 3500, 10, 499, 33.77, "Friedrich Oskar Giesel"), // 89 Ac
  d('solid', 2023, 5061, 11.724, 587, 112.72, "Jöns Jakob Berzelius"), // 90 Th
  d('solid', 1841, 4300, 15.37, 568, 53.03, "William Crookes"), // 91 Pa
  d('solid', 1405.3, 4404, 19.1, 597.6, 50.94, "Martin Heinrich Klaproth"), // 92 U
  d('solid', 912, 4447, 20.45, 604.5, 45.85, "Edwin McMillan"), // 93 Np
  d('solid', 912.5, 3505, 19.816, 584.7, -48.33, "Glenn T. Seaborg"), // 94 Pu
  d('solid', 1449, 2880, 12, 578, 9.93, "Glenn T. Seaborg"), // 95 Am
  d('solid', 1613, 3383, 13.51, 581, 27.17, "Glenn T. Seaborg"), // 96 Cm
  d('solid', 1259, 2900, 14.78, 601, -165.24, "Lawrence Berkeley National Laboratory"), // 97 Bk
  d('solid', 1173, 1743, 15.1, 608, -97.31, "Lawrence Berkeley National Laboratory"), // 98 Cf
  d('solid', 1133, 1269, 8.84, 619, -28.6, "Lawrence Berkeley National Laboratory"), // 99 Es
  d('solid', 1800, null, null, 627, 33.96, "Lawrence Berkeley National Laboratory"), // 100 Fm
  d('solid', 1100, null, null, 635, 93.91, "Lawrence Berkeley National Laboratory"), // 101 Md
  d('solid', 1100, null, null, 642, -223.22, "Joint Institute for Nuclear Research"), // 102 No
  d('solid', 1900, null, null, 470, -30.04, "Lawrence Berkeley National Laboratory"), // 103 Lr
  d('solid', 2400, 5800, 23.2, 580, null, "Joint Institute for Nuclear Research"), // 104 Rf
  d('solid', null, null, 29.3, null, null, "Joint Institute for Nuclear Research"), // 105 Db
  d('solid', null, null, 35, null, null, "Lawrence Berkeley National Laboratory"), // 106 Sg
  d('solid', null, null, 37.1, null, null, "Gesellschaft für Schwerionenforschung"), // 107 Bh
  d('solid', 126, null, 40.7, null, null, "Gesellschaft für Schwerionenforschung"), // 108 Hs
  d('solid', null, null, 37.4, null, null, "Gesellschaft für Schwerionenforschung"), // 109 Mt
  d('solid', null, null, 34.8, null, null, "Gesellschaft für Schwerionenforschung"), // 110 Ds
  d('solid', null, null, 28.7, null, 151, "Gesellschaft für Schwerionenforschung"), // 111 Rg
  d('liquid', null, 3570, 14, null, null, "Gesellschaft für Schwerionenforschung"), // 112 Cn
  d('solid', 700, 1430, 16, null, 66.6, "RIKEN"), // 113 Nh
  d('solid', 340, 420, 14, null, null, "Joint Institute for Nuclear Research"), // 114 Fl
  d('solid', 670, 1400, 13.5, null, 35.3, "Joint Institute for Nuclear Research"), // 115 Mc
  d('solid', 709, 1085, 12.9, null, 74.9, "Joint Institute for Nuclear Research"), // 116 Lv
  d('solid', 723, 883, 7.17, null, 165.9, "Joint Institute for Nuclear Research"), // 117 Ts
  d('solid', null, 350, 4.95, null, 5.40318, "Joint Institute for Nuclear Research"), // 118 Og
];

export function getElementData(z: number): ElementData {
  return ELEMENT_DATA[z - 1] ?? d(null, null, null, null, null, null, null);
}
