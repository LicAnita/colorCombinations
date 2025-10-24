// Base de datos de colores del libro (138 colores)
const bookColors = [
  { name: "Hermosa Pink", rgb: [255, 193, 226] },
  { name: "Corinthian Pink", rgb: [255, 185, 200] },
  { name: "Cameo Pink", rgb: [226, 180, 189] },
  { name: "Fawn", rgb: [203, 160, 141] },
  { name: "Light Brown Drab", rgb: [172, 143, 149] },
  { name: "Coral Red", rgb: [255, 137, 122] },
  { name: "Fresh Color", rgb: [255, 142, 112] },
  { name: "Grenadine Pink", rgb: [255, 121, 101] },
  { name: "Eosine Pink", rgb: [255, 121, 178] },
  { name: "Spinel Red", rgb: [255, 103, 166] },
  { name: "Old Rose", rgb: [200, 97, 109] },
  { name: "Eugenia Red", rgb: [210, 65, 82] },
  { name: "Raw Sienna", rgb: [167, 94, 33] },
  { name: "Vinaceous Tawny", rgb: [187, 85, 33] },
  { name: "Jasper Red", rgb: [237, 63, 33] },
  { name: "Spectrum Red", rgb: [224, 36, 38] },
  { name: "Red Orange", rgb: [215, 56, 40] },
  { name: "Etruscan Red", rgb: [183, 72, 60] },
  { name: "Burnt Sienna", rgb: [152, 67, 33] },
  { name: "Ocher Red", rgb: [147, 72, 55] },
  { name: "Scarlet", rgb: [196, 41, 49] },
  { name: "Carmine", rgb: [194, 32, 59] },
  { name: "Indian Lake", rgb: [192, 49, 108] },
  { name: "Rosolane Purple", rgb: [170, 44, 120] },
  { name: "Pomegranate Purple", rgb: [172, 29, 87] },
  { name: "Hydrangea Red", rgb: [147, 46, 68] },
  { name: "Brick Red", rgb: [147, 53, 32] },
  { name: "Carmine Red", rgb: [139, 36, 43] },
  { name: "Pompeian Red", rgb: [144, 33, 45] },
  { name: "Red", rgb: [158, 36, 55] },
  { name: "Brown", rgb: [104, 58, 38] },
  { name: "Hay's Russet", rgb: [100, 44, 33] },
  { name: "Vandyke Red", rgb: [107, 34, 27] },
  { name: "Pansy Purple", rgb: [104, 29, 59] },
  { name: "Pale Burnt Lake", rgb: [107, 39, 38] },
  { name: "Violet Red", rgb: [97, 41, 94] },
  { name: "Vistoris Lake", rgb: [95, 53, 61] },
  { name: "Sulphur Yellow", rgb: [255, 250, 207] },
  { name: "Pale Lemon Yellow", rgb: [255, 250, 188] },
  { name: "Naples Yellow", rgb: [255, 246, 175] },
  { name: "Ivory Buff", rgb: [244, 227, 175] },
  { name: "Seashell Pink", rgb: [255, 224, 215] },
  { name: "Light Pinkish Cinnamon", rgb: [255, 216, 178] },
  { name: "Pinkish Cinnamon", rgb: [242, 196, 144] },
  { name: "Cinnamon Buff", rgb: [255, 211, 143] },
  { name: "Cream Yellow", rgb: [255, 205, 121] },
  { name: "Golden Yellow", rgb: [248, 178, 85] },
  { name: "Vinaceous Cinnamon", rgb: [245, 178, 157] },
  { name: "Ochraceous Salmon", rgb: [219, 169, 128] },
  { name: "Isabella Color", rgb: [202, 171, 114] },
  { name: "Maple", rgb: [196, 162, 104] },
  { name: "Olive Buff", rgb: [200, 196, 150] },
  { name: "Ecru", rgb: [206, 184, 150] },
  { name: "Yellow", rgb: [255, 255, 0] },
  { name: "Lemon Yellow", rgb: [255, 255, 85] },
  { name: "Apricot Yellow", rgb: [255, 240, 0] },
  { name: "Pyrite Yellow", rgb: [213, 192, 77] },
  { name: "Olive Ocher", rgb: [215, 186, 52] },
  { name: "Yellow Ocher", rgb: [226, 185, 45] },
  { name: "Orange Yellow", rgb: [255, 191, 0] },
  { name: "Yellow Orange", rgb: [255, 161, 0] },
  { name: "Apricot Orange", rgb: [255, 140, 85] },
  { name: "Orange", rgb: [255, 117, 0] },
  { name: "Peach Red", rgb: [255, 77, 51] },
  { name: "English Red", rgb: [216, 98, 33] },
  { name: "Cinnamon Rufous", rgb: [199, 115, 57] },
  { name: "Orange Rufous", rgb: [196, 106, 33] },
  { name: "Sulphine Yellow", rgb: [207, 175, 33] },
  { name: "Khaki", rgb: [189, 147, 33] },
  { name: "Citron Yellow", rgb: [183, 195, 53] },
  { name: "Citrine", rgb: [172, 158, 33] },
  { name: "Buffy Citrine", rgb: [155, 140, 65] },
  { name: "Dark Citrine", rgb: [150, 142, 91] },
  { name: "Light Grayish Olive", rgb: [142, 138, 104] },
  { name: "Kronberg's Green", rgb: [144, 149, 97] },
  { name: "Olive", rgb: [128, 124, 41] },
  { name: "Orange Citrine", rgb: [158, 122, 45] },
  { name: "Sudan Brown", rgb: [161, 104, 77] },
  { name: "Olive Green", rgb: [109, 115, 52] },
  { name: "Light Brownish Olive", rgb: [143, 119, 77] },
  { name: "Deep Grayish Olive", rgb: [105, 97, 62] },
  { name: "Pale Raw Umber", rgb: [118, 87, 47] },
  { name: "Sepia", rgb: [102, 76, 33] },
  { name: "Madder Brown", rgb: [124, 52, 33] },
  { name: "Mars Brown/Tobacco", rgb: [104, 55, 28] },
  { name: "Vandyke Brown", rgb: [78, 52, 32] },
  { name: "Turquoise Green", rgb: [156, 230, 215] },
  { name: "Glaucous Green", rgb: [161, 211, 204] },
  { name: "Dark Greenish Glaucous", rgb: [170, 193, 168] },
  { name: "Yellow Green", rgb: [191, 230, 112] },
  { name: "Light Green Yellow", rgb: [212, 230, 112] },
  { name: "Night Green", rgb: [91, 197, 73] },
  { name: "Olive Yellow", rgb: [175, 170, 94] },
  { name: "Artemisia Green", rgb: [117, 152, 144] },
  { name: "Andover Green", rgb: [112, 130, 122] },
  { name: "Rainette Green", rgb: [126, 143, 102] },
  { name: "Chromium Green", rgb: [125, 158, 114] },
  { name: "Pistachio Green", rgb: [230, 199, 135] },
  { name: "Sea Green", rgb: [0, 179, 152] },
  { name: "Light Porcelain Green", rgb: [0, 159, 150] },
  { name: "Green", rgb: [65, 167, 112] },
  { name: "Dull Viridian Green", rgb: [0, 152, 102] },
  { name: "Oil Green", rgb: [147, 158, 33] },
  { name: "Diamine Green", rgb: [0, 150, 73] },
  { name: "Cossack Green", rgb: [78, 125, 68] },
  { name: "Lincoln Green", rgb: [91, 94, 52] },
  { name: "Blackish Olive", rgb: [78, 95, 79] },
  { name: "Deep Slate Olive", rgb: [53, 63, 47] },
  { name: "Nile Blue", rgb: [166, 230, 234] },
  { name: "Pale King's Blue", rgb: [157, 217, 234] },
  { name: "Light Glaucous Blue", rgb: [149, 202, 214] },
  { name: "Salvia Blue", rgb: [143, 171, 211] },
  { name: "Cobalt Green", rgb: [154, 230, 175] },
  { name: "Calamine Blue", rgb: [102, 200, 224] },
  { name: "Venice Green", rgb: [73, 191, 193] },
  { name: "Cerulian Blue", rgb: [0, 144, 178] },
  { name: "Peacock Blue", rgb: [0, 142, 156] },
  { name: "Green Blue", rgb: [0, 150, 161] },
  { name: "Olympic Blue", rgb: [79, 125, 191] },
  { name: "Blue", rgb: [0, 97, 204] },
  { name: "Antwarp Blue", rgb: [0, 87, 149] },
  { name: "Helvetia Blue", rgb: [0, 67, 135] },
  { name: "Dark Medici Blue", rgb: [75, 106, 116] },
  { name: "Dusky Green", rgb: [0, 89, 73] },
  { name: "Deep Lyons Blue", rgb: [0, 48, 121] },
  { name: "Violet Blue", rgb: [64, 59, 116] },
  { name: "Vander Poel's Blue", rgb: [0, 65, 104] },
  { name: "Dark Tyrian Blue", rgb: [26, 52, 82] },
  { name: "Dull Violet Black", rgb: [26, 28, 64] },
  { name: "Deep Indigo", rgb: [16, 20, 36] },
  { name: "Deep Slate Green", rgb: [24, 38, 33] },
  { name: "Grayish Lavender", rgb: [198, 184, 224] },
  { name: "Laelia Pink", rgb: [218, 151, 186] },
  { name: "Lilac", rgb: [200, 142, 198] },
  { name: "Eupatorium Purple", rgb: [201, 83, 163] },
  { name: "Light Mauve", rgb: [168, 117, 178] },
  { name: "Aconite Violet", rgb: [175, 108, 177] },
  { name: "Dull Blue Violet", rgb: [135, 115, 168] },
  { name: "Dark Soft Violet", rgb: [104, 94, 159] },
  { name: "Blue Violet", rgb: [98, 74, 179] },
  { name: "Purple Drab", rgb: [133, 88, 94] },
  { name: "Deep Violet/Plumbeous", rgb: [118, 115, 128] },
  { name: "Vernonia Purple", rgb: [147, 73, 94] },
  { name: "Dark Slate Purple", rgb: [115, 58, 75] },
  { name: "Taupe Brown", rgb: [133, 77, 102] },
  { name: "Violet Carmine", rgb: [133, 49, 65] },
  { name: "Violet", rgb: [74, 47, 148] },
  { name: "Red Violet", rgb: [109, 32, 97] },
  { name: "Cotinga Purple", rgb: [91, 32, 69] },
  { name: "Dusky Madder Violet", rgb: [97, 32, 66] },
  { name: "White", rgb: [255, 255, 255] },
  { name: "Neutral Gray", rgb: [200, 202, 203] },
  { name: "Mineral Gray", rgb: [178, 185, 184] },
  { name: "Warm Gray", rgb: [179, 171, 161] },
  { name: "Slate Color", rgb: [53, 59, 62] },
  { name: "Black", rgb: [0, 0, 0] },
  { name: "Benzol Green", rgb: [0, 152, 80] },
];

// Base de datos de combinaciones de colores (limpias y con IDs consecutivos)
const combinations = [
  {
    id: 1,
    colors: ["English Red", "Cerulian Blue"],
  },
  {
    id: 2,
    colors: ["Dark Tyrian Blue", "Yellow Orange"],
  },
  {
    id: 3,
    colors: ["Pale Lemon Yellow", "Raw Sienna"],
  },
  {
    id: 4,
    colors: ["Red Violet", "Isabella Color"],
  },
  {
    id: 5,
    colors: ["Cossack Green", "Vander Poel's Blue"],
  },
  {
    id: 6,
    colors: ["Deep Indigo", "Grenadine Pink"],
  },
  {
    id: 7,
    colors: ["Glaucous Green", "Orange"],
  },
  {
    id: 8,
    colors: ["Cinnamon Rufous", "Grayish Lavender"],
  },
  {
    id: 9,
    colors: ["Dull Blue Violet", "Violet Red"],
  },
  {
    id: 10,
    colors: ["Dark Citrine", "Cinnamon Rufous"],
  },
  {
    id: 11,
    colors: ["Mineral Gray", "Ivory Buff"],
  },
  {
    id: 12,
    colors: ["Green Blue", "Isabella Color"],
  },
  {
    id: 13,
    colors: ["Raw Sienna", "Vernonia Purple"],
  },
  {
    id: 14,
    colors: ["Naples Yellow", "Spinel Red"],
  },
  {
    id: 15,
    colors: ["Grayish Lavender", "Benzol Green"],
  },
  {
    id: 16,
    colors: ["Pale King's Blue", "Vandyke Red"],
  },
  {
    id: 17,
    colors: ["Eugenia Red", "Sea Green"],
  },
  {
    id: 18,
    colors: ["Dusky Madder Violet", "Fawn"],
  },
  {
    id: 19,
    colors: ["Night Green", "Mars Brown/Tobacco"],
  },
  {
    id: 20,
    colors: ["Laelia Pink", "Calamine Blue"],
  },
  {
    id: 21,
    colors: ["Grenadine Pink", "Sea Green"],
  },
  {
    id: 22,
    colors: ["Deep Lyons Blue", "Yellow"],
  },
  {
    id: 23,
    colors: ["Light Mauve", "Cinnamon Buff"],
  },
  {
    id: 24,
    colors: ["Vernonia Purple", "Sepia"],
  },
  {
    id: 25,
    colors: ["Etruscan Red", "Nile Blue"],
  },
  {
    id: 26,
    colors: ["Pale Raw Umber", "Golden Yellow"],
  },
  {
    id: 27,
    colors: ["Corinthian Pink", "Slate Color"],
  },
  {
    id: 28,
    colors: ["Deep Indigo", "Madder Brown"],
  },
  {
    id: 29,
    colors: ["Salvia Blue", "Kronberg's Green"],
  },
  {
    id: 30,
    colors: ["Mineral Gray", "Pompeian Red"],
  },
  {
    id: 31,
    colors: ["Pale Lemon Yellow", "Red Orange"],
  },
  {
    id: 32,
    colors: ["Night Green", "Ochraceous Salmon"],
  },
  {
    id: 33,
    colors: ["Raw Sienna", "Slate Color"],
  },
  {
    id: 34,
    colors: ["Eosine Pink", "Neutral Gray"],
  },
  {
    id: 35,
    colors: ["Carmine Red", "Light Brown Drab"],
  },
  {
    id: 36,
    colors: ["Sulphine Yellow", "Turquoise Green"],
  },
  {
    id: 37,
    colors: ["Red Violet", "Brick Red"],
  },
  {
    id: 38,
    colors: ["Diamine Green", "Deep Lyons Blue"],
  },
  {
    id: 39,
    colors: ["Carmine", "Helvetia Blue"],
  },
  {
    id: 40,
    colors: ["Vinaceous Tawny", "Citron Yellow"],
  },
  {
    id: 41,
    colors: ["Dark Citrine", "Calamine Blue"],
  },
  {
    id: 42,
    colors: ["Violet", "Yellow Ocher"],
  },
  {
    id: 43,
    colors: ["Aconite Violet", "Corinthian Pink"],
  },
  {
    id: 44,
    colors: ["Olympic Blue", "Light Porcelain Green"],
  },
  {
    id: 45,
    colors: ["Seashell Pink", "Lemon Yellow"],
  },
  {
    id: 46,
    colors: ["Orange", "Black"],
  },
  {
    id: 47,
    colors: ["Grayish Lavender", "Etruscan Red"],
  },
  {
    id: 48,
    colors: ["Rosolane Purple", "Helvetia Blue"],
  },
  {
    id: 49,
    colors: ["Pale King's Blue", "Blue"],
  },
  {
    id: 50,
    colors: ["Dusky Madder Violet", "Ivory Buff"],
  },
  {
    id: 51,
    colors: ["Blue", "Carmine Red"],
  },
  {
    id: 52,
    colors: ["Black", "Sulphur Yellow"],
  },
  {
    id: 53,
    colors: ["Yellow Orange", "Dusky Madder Violet"],
  },
  {
    id: 54,
    colors: ["Benzol Green", "Light Glaucous Blue"],
  },
  {
    id: 55,
    colors: ["Old Rose", "White"],
  },
  {
    id: 56,
    colors: ["Grayish Lavender", "Violet"],
  },
  {
    id: 57,
    colors: ["Taupe Brown", "Slate Color"],
  },
  {
    id: 58,
    colors: ["Sea Green", "Hay's Russet"],
  },
  {
    id: 59,
    colors: ["Citrine", "Eosine Pink"],
  },
  {
    id: 60,
    colors: ["Dark Tyrian Blue", "Pale Lemon Yellow"],
  },
  {
    id: 61,
    colors: ["Cotinga Purple", "Light Green Yellow"],
  },
  {
    id: 62,
    colors: ["Black", "Yellow"],
  },
  {
    id: 63,
    colors: ["Vistoris Lake", "Cerulian Blue"],
  },
  {
    id: 64,
    colors: ["Aconite Violet", "Dark Soft Violet"],
  },
  {
    id: 65,
    colors: ["Sulphine Yellow", "Calamine Blue"],
  },
  {
    id: 66,
    colors: ["Olive Green", "Olive Ocher"],
  },
  {
    id: 67,
    colors: ["Dark Tyrian Blue", "Olympic Blue"],
  },
  {
    id: 68,
    colors: ["Yellow", "Light Brown Drab"],
  },
  {
    id: 69,
    colors: ["Black", "Warm Gray"],
  },
  {
    id: 70,
    colors: ["Lincoln Green", "Raw Sienna"],
  },
  {
    id: 71,
    colors: ["Ochraceous Salmon", "Pompeian Red"],
  },
  {
    id: 72,
    colors: ["Pale King's Blue", "Sulphur Yellow"],
  },
  {
    id: 73,
    colors: ["Rainette Green", "Pale Raw Umber"],
  },
  {
    id: 74,
    colors: ["Green Blue", "Turquoise Green"],
  },
  {
    id: 75,
    colors: ["Pale King's Blue", "Violet Blue"],
  },
  {
    id: 76,
    colors: ["Pale Lemon Yellow", "Warm Gray"],
  },
  {
    id: 77,
    colors: ["Eugenia Red", "Vander Poel's Blue"],
  },
  {
    id: 78,
    colors: ["Venice Green", "Pinkish Cinnamon"],
  },
  {
    id: 79,
    colors: ["Green Blue", "Madder Brown"],
  },
  {
    id: 80,
    colors: ["Sulphur Yellow", "Light Mauve"],
  },
  {
    id: 81,
    colors: ["Golden Yellow", "Warm Gray"],
  },
  {
    id: 82,
    colors: ["Hay's Russet", "Dusky Madder Violet"],
  },
  {
    id: 83,
    colors: ["Violet Blue", "Olive Buff"],
  },
  {
    id: 84,
    colors: ["Seashell Pink", "Deep Slate Green"],
  },
  {
    id: 85,
    colors: ["Antwarp Blue", "Vinaceous Tawny"],
  },
  {
    id: 86,
    colors: ["Raw Sienna", "Sea Green"],
  },
  {
    id: 87,
    colors: ["Citron Yellow", "Corinthian Pink"],
  },
  {
    id: 88,
    colors: ["Blue", "Seashell Pink"],
  },
  {
    id: 89,
    colors: ["Yellow Orange", "Violet Blue"],
  },
  {
    id: 90,
    colors: ["Aconite Violet", "Eosine Pink"],
  },
  {
    id: 91,
    colors: ["Vistoris Lake", "Orange Rufous"],
  },
  {
    id: 92,
    colors: ["Coral Red", "Benzol Green"],
  },
  {
    id: 93,
    colors: ["Light Glaucous Blue", "Citrine"],
  },
  {
    id: 94,
    colors: ["Dusky Green", "Ivory Buff"],
  },
  {
    id: 95,
    colors: ["Hay's Russet", "Dull Violet Black"],
  },
  {
    id: 96,
    colors: ["Olive", "Yellow Ocher"],
  },
  {
    id: 97,
    colors: ["Corinthian Pink", "Etruscan Red"],
  },
  {
    id: 98,
    colors: ["Madder Brown", "Violet Blue"],
  },
  {
    id: 99,
    colors: ["Pale Lemon Yellow", "Cerulian Blue"],
  },
  {
    id: 100,
    colors: ["Buffy Citrine", "Dull Blue Violet"],
  },
  {
    id: 101,
    colors: ["Deep Lyons Blue", "Cameo Pink"],
  },
  {
    id: 102,
    colors: ["Ivory Buff", "Orange Rufous"],
  },
  {
    id: 103,
    colors: ["Dusky Madder Violet", "Cinnamon Rufous"],
  },
  {
    id: 104,
    colors: ["Sulphur Yellow", "Carmine Red"],
  },
  {
    id: 105,
    colors: ["Cameo Pink", "Chromium Green"],
  },
  {
    id: 106,
    colors: ["Dull Violet Black", "Antwarp Blue"],
  },
  {
    id: 107,
    colors: ["Light Grayish Olive", "Apricot Yellow"],
  },
  {
    id: 108,
    colors: ["Eosine Pink", "Brick Red"],
  },
  {
    id: 109,
    colors: ["Pale Lemon Yellow", "Blackish Olive"],
  },
  {
    id: 110,
    colors: ["Brown", "Vandyke Brown"],
  },
  {
    id: 111,
    colors: ["Pale Lemon Yellow", "Yellow Green"],
  },
  {
    id: 112,
    colors: ["Black", "Grenadine Pink"],
  },
  {
    id: 113,
    colors: ["Seashell Pink", "Vandyke Brown"],
  },
  {
    id: 114,
    colors: ["Antwarp Blue", "Orange Yellow"],
  },
  {
    id: 115,
    colors: ["Naples Yellow", "Peach Red"],
  },
  {
    id: 116,
    colors: ["Blue Violet", "Cameo Pink"],
  },
  {
    id: 117,
    colors: ["Carmine", "Black"],
  },
  {
    id: 118,
    colors: ["Vandyke Brown", "Yellow Ocher"],
  },
  {
    id: 119,
    colors: ["Dark Tyrian Blue", "Light Glaucous Blue"],
  },
  {
    id: 120,
    colors: ["Cameo Pink", "Pompeian Red"],
  },
  {
    id: 121,
    colors: ["Lincoln Green", "Ochraceous Salmon", "Brown"],
  },
  {
    id: 122,
    colors: ["Benzol Green", "Cream Yellow", "Carmine"],
  },
  {
    id: 123,
    colors: ["Coral Red", "Taupe Brown", "Lemon Yellow"],
  },
  {
    id: 124,
    colors: ["Olive Yellow", "Yellow Ocher", "Pale Burnt Lake"],
  },
  {
    id: 125,
    colors: ["Cerulian Blue", "Fawn", "Violet Blue"],
  },
  {
    id: 126,
    colors: ["Yellow Ocher", "Deep Lyons Blue", "Ivory Buff"],
  },
  {
    id: 127,
    colors: ["Cinnamon Buff", "Pistachio Green", "Dark Soft Violet"],
  },
  {
    id: 128,
    colors: ["Venice Green", "Light Mauve", "Corinthian Pink"],
  },
  {
    id: 129,
    colors: ["Khaki", "Salvia Blue", "Apricot Yellow"],
  },
  {
    id: 130,
    colors: ["Carmine Red", "Violet", "Raw Sienna"],
  },
  {
    id: 131,
    colors: ["English Red", "Peacock Blue", "Raw Sienna"],
  },
  {
    id: 132,
    colors: ["Citrine", "Golden Yellow", "Sulphur Yellow"],
  },
  {
    id: 133,
    colors: ["Sea Green", "Vandyke Red", "Citrine"],
  },
  {
    id: 134,
    colors: ["Eosine Pink", "Light Mauve", "Red Violet"],
  },
  {
    id: 135,
    colors: ["Salvia Blue", "Sulphur Yellow", "Cossack Green"],
  },
  {
    id: 136,
    colors: ["Red Violet", "Scarlet", "Dull Viridian Green"],
  },
  {
    id: 137,
    colors: ["Etruscan Red", "Pistachio Green", "Cinnamon Buff"],
  },
  {
    id: 138,
    colors: ["Golden Yellow", "Venice Green", "Lemon Yellow"],
  },
  {
    id: 139,
    colors: ["Neutral Gray", "Deep Indigo", "Salvia Blue"],
  },
  {
    id: 140,
    colors: ["Golden Yellow", "Slate Color", "Antwarp Blue"],
  },
  {
    id: 141,
    colors: ["Orange", "Dark Tyrian Blue", "Yellow Green"],
  },
  {
    id: 142,
    colors: ["Hydrangea Red", "Salvia Blue", "Sulphine Yellow"],
  },
  {
    id: 143,
    colors: ["Warm Gray", "Blue", "Lilac"],
  },
  {
    id: 144,
    colors: ["Orange", "Black", "Rosolane Purple"],
  },
  {
    id: 145,
    colors: ["Dull Violet Black", "Brown", "Citron Yellow"],
  },
  {
    id: 146,
    colors: ["Khaki", "Diamine Green", "Deep Grayish Olive"],
  },
  {
    id: 147,
    colors: ["Turquoise Green", "Vandyke Red", "Spinel Red"],
  },
  {
    id: 148,
    colors: ["Orange Yellow", "Cerulian Blue", "Olive Ocher"],
  },
  {
    id: 149,
    colors: ["Deep Slate Green", "Orange", "Olive Ocher"],
  },
  {
    id: 150,
    colors: ["Seashell Pink", "Citron Yellow", "Glaucous Green"],
  },
  {
    id: 151,
    colors: ["Yellow Orange", "Vander Poel's Blue", "Sulphur Yellow"],
  },
  {
    id: 152,
    colors: ["Etruscan Red", "Light Glaucous Blue", "Hay's Russet"],
  },
  {
    id: 153,
    colors: ["Eosine Pink", "Orange Yellow", "Citron Yellow"],
  },
  {
    id: 154,
    colors: ["Carmine", "Yellow", "Blue"],
  },
  {
    id: 155,
    colors: ["Benzol Green", "Jasper Red", "Deep Indigo"],
  },
  {
    id: 156,
    colors: ["Violet", "Olive Ocher", "Cobalt Green"],
  },
  {
    id: 157,
    colors: ["Pansy Purple", "Olive Ocher", "Olympic Blue"],
  },
  {
    id: 158,
    colors: ["Cinnamon Rufous", "Night Green", "Lemon Yellow"],
  },
  {
    id: 159,
    colors: ["Calamine Blue", "Khaki", "Grayish Lavender"],
  },
  {
    id: 160,
    colors: ["Dark Medici Blue", "Pale Raw Umber", "Sulphine Yellow"],
  },
  {
    id: 161,
    colors: ["Pinkish Cinnamon", "Helvetia Blue", "Brown"],
  },
  {
    id: 162,
    colors: ["Rainette Green", "Old Rose", "Lilac"],
  },
  {
    id: 163,
    colors: ["Turquoise Green", "Antwarp Blue", "Apricot Yellow"],
  },
  {
    id: 164,
    colors: ["Orange Yellow", "Violet", "Red Orange"],
  },
  {
    id: 165,
    colors: ["Vistoris Lake", "Spinel Red", "Cameo Pink"],
  },
  {
    id: 166,
    colors: ["Grenadine Pink", "Naples Yellow", "Deep Slate Green"],
  },
  {
    id: 167,
    colors: ["Pale King's Blue", "Ecru", "Vander Poel's Blue"],
  },
  {
    id: 168,
    colors: ["Vander Poel's Blue", "Lemon Yellow", "Vernonia Purple"],
  },
  {
    id: 169,
    colors: ["Corinthian Pink", "Warm Gray", "Pale Lemon Yellow"],
  },
  {
    id: 170,
    colors: ["Rosolane Purple", "Orange Yellow", "Red Violet"],
  },
  {
    id: 171,
    colors: ["Yellow Orange", "Glaucous Green", "Pale Burnt Lake"],
  },
  {
    id: 172,
    colors: ["Antwarp Blue", "Red Violet", "Cinnamon Rufous"],
  },
  {
    id: 173,
    colors: ["Lemon Yellow", "Madder Brown", "Turquoise Green"],
  },
  {
    id: 174,
    colors: ["Taupe Brown", "Grayish Lavender", "Corinthian Pink"],
  },
  {
    id: 175,
    colors: ["Olive Buff", "Pinkish Cinnamon", "Blue Violet"],
  },
  {
    id: 176,
    colors: ["Calamine Blue", "Hermosa Pink", "Seashell Pink"],
  },
  {
    id: 177,
    colors: ["Buffy Citrine", "Pale Burnt Lake", "Grayish Lavender"],
  },
  {
    id: 178,
    colors: ["Light Glaucous Blue", "Ivory Buff", "Green Blue"],
  },
  {
    id: 179,
    colors: ["Red Orange", "Deep Lyons Blue", "Golden Yellow"],
  },
  {
    id: 180,
    colors: ["Light Mauve", "Neutral Gray", "Cinnamon Buff"],
  },
  {
    id: 181,
    colors: ["Cotinga Purple", "Violet", "Carmine Red"],
  },
  {
    id: 182,
    colors: ["Vandyke Brown", "Raw Sienna", "Deep Indigo"],
  },
  {
    id: 183,
    colors: ["Vernonia Purple", "Red Violet", "Deep Violet/Plumbeous"],
  },
  {
    id: 184,
    colors: ["Light Grayish Olive", "Ivory Buff", "Spinel Red"],
  },
  {
    id: 185,
    colors: ["Pale Lemon Yellow", "Light Brown Drab", "Etruscan Red"],
  },
  {
    id: 186,
    colors: ["Hay's Russet", "Blue", "Ochraceous Salmon"],
  },
  {
    id: 187,
    colors: ["Grayish Lavender", "Helvetia Blue", "Aconite Violet"],
  },
  {
    id: 188,
    colors: ["Cobalt Green", "Rainette Green", "Salvia Blue"],
  },
  {
    id: 189,
    colors: ["Venice Green", "Lemon Yellow", "Deep Slate Olive"],
  },
  {
    id: 190,
    colors: ["Black", "English Red", "Ivory Buff"],
  },
  {
    id: 191,
    colors: ["Blue", "Light Brown Drab", "Yellow Ocher"],
  },
  {
    id: 192,
    colors: ["Cream Yellow", "Deep Violet/Plumbeous", "Vandyke Brown"],
  },
  {
    id: 193,
    colors: ["Light Porcelain Green", "Naples Yellow", "Grenadine Pink"],
  },
  {
    id: 194,
    colors: ["Jasper Red", "Olympic Blue", "Seashell Pink"],
  },
  {
    id: 195,
    colors: ["Spinel Red", "Pale Lemon Yellow", "Neutral Gray"],
  },
  {
    id: 196,
    colors: ["Citron Yellow", "Blue Violet", "Pale King's Blue"],
  },
  {
    id: 197,
    colors: ["Dark Soft Violet", "Eosine Pink", "Neutral Gray"],
  },
  {
    id: 198,
    colors: ["Green", "Apricot Yellow", "Burnt Sienna"],
  },
  {
    id: 199,
    colors: ["Deep Lyons Blue", "Ocher Red", "Light Brownish Olive"],
  },
  {
    id: 200,
    colors: ["Olive Buff", "Carmine Red", "Chromium Green"],
  },
  {
    id: 2001,
    colors: ["Olive", "Grenadine Pink", "Cobalt Green"],
  },
  {
    id: 202,
    colors: ["Cobalt Green", "Slate Color", "Turquoise Green"],
  },
  {
    id: 203,
    colors: ["Vinaceous Cinnamon", "Lincoln Green", "Pale Lemon Yellow"],
  },
  {
    id: 204,
    colors: ["Rosolane Purple", "Light Glaucous Blue", "Cinnamon Rufous"],
  },
  {
    id: 205,
    colors: ["Vinaceous Cinnamon", "Pale Burnt Lake", "Violet"],
  },
  {
    id: 206,
    colors: ["Corinthian Pink", "Cinnamon Rufous", "Golden Yellow"],
  },
  {
    id: 207,
    colors: ["Black", "Glaucous Green", "Sudan Brown"],
  },
  {
    id: 208,
    colors: ["Green Blue", "Sulphur Yellow", "Antwarp Blue"],
  },
  {
    id: 209,
    colors: ["Yellow Orange", "Salvia Blue", "Ivory Buff"],
  },
  {
    id: 210,
    colors: ["Lemon Yellow", "Lincoln Green", "Cinnamon Buff"],
  },
  {
    id: 211,
    colors: ["Deep Indigo", "Apricot Orange", "Olive Yellow"],
  },
  {
    id: 212,
    colors: ["Orange Citrine", "Salvia Blue", "Pompeian Red"],
  },
  {
    id: 213,
    colors: ["Apricot Yellow", "Pale King's Blue", "Vinaceous Cinnamon"],
  },
  {
    id: 214,
    colors: ["Sudan Brown", "Ivory Buff", "Violet"],
  },
  {
    id: 215,
    colors: ["Eupatorium Purple", "Cream Yellow", "Blue"],
  },
  {
    id: 216,
    colors: ["Jasper Red", "Black", "Green"],
  },
  {
    id: 217,
    colors: ["Pale Burnt Lake", "Ochraceous Salmon", "Diamine Green"],
  },
  {
    id: 218,
    colors: ["Deep Violet/Plumbeous", "Grayish Lavender", "Helvetia Blue"],
  },
  {
    id: 219,
    colors: ["Jasper Red", "Dusky Green", "Chromium Green"],
  },
  {
    id: 220,
    colors: ["Aconite Violet", "Pomegranate Purple", "Ochraceous Salmon"],
  },
  {
    id: 221,
    colors: ["Black", "Carmine Red", "Neutral Gray"],
  },
  {
    id: 222,
    colors: ["Yellow Orange", "Yellow Ocher", "Orange Rufous"],
  },
  {
    id: 223,
    colors: ["Light Brown Drab", "Ochraceous Salmon", "Turquoise Green"],
  },
  {
    id: 224,
    colors: ["Dark Medici Blue", "Spinel Red", "Taupe Brown"],
  },
  {
    id: 225,
    colors: ["Dark Slate Purple", "Dusky Green", "Carmine"],
  },
  {
    id: 226,
    colors: ["Violet", "Cream Yellow", "Vistoris Lake"],
  },
  {
    id: 227,
    colors: ["Cerulian Blue", "Light Glaucous Blue", "Hermosa Pink"],
  },
  {
    id: 228,
    colors: ["Carmine Red", "Neutral Gray", "Pale Lemon Yellow"],
  },
  {
    id: 229,
    colors: ["Neutral Gray", "Deep Slate Olive", "Golden Yellow"],
  },
  {
    id: 230,
    colors: ["Grenadine Pink", "Turquoise Green", "Cobalt Green"],
  },
  {
    id: 231,
    colors: ["Hay's Russet", "Cameo Pink", "Olympic Blue"],
  },
  {
    id: 232,
    colors: ["Deep Indigo", "Carmine", "Pinkish Cinnamon"],
  },
  {
    id: 233,
    colors: ["Violet Blue", "Carmine Red", "Buffy Citrine"],
  },
  {
    id: 234,
    colors: ["Pale King's Blue", "Pale Raw Umber", "Cinnamon Buff"],
  },
  {
    id: 235,
    colors: ["Yellow Orange", "Ivory Buff", "Grayish Lavender"],
  },
  {
    id: 236,
    colors: ["Purple Drab", "Deep Lyons Blue", "Khaki"],
  },
  {
    id: 237,
    colors: ["Carmine Red", "Salvia Blue", "Madder Brown"],
  },
  {
    id: 238,
    colors: ["Warm Gray", "Cotinga Purple", "Ochraceous Salmon"],
  },
  {
    id: 239,
    colors: ["Light Brown Drab", "Glaucous Green", "Pyrite Yellow"],
  },
  {
    id: 240,
    colors: ["Fresh Color", "Cerulian Blue", "Yellow"],
  },
  {
    id: 241,
    colors: [
      "Red Orange",
      "Dark Medici Blue",
      "Pale Lemon Yellow",
      "Isabella Color",
    ],
  },
  {
    id: 242,
    colors: ["Eosine Pink", "Diamine Green", "Burnt Sienna", "Black"],
  },
  {
    id: 243,
    colors: ["Raw Sienna", "Olive Green", "Ivory Buff", "Slate Color"],
  },
  {
    id: 244,
    colors: [
      "Light Brown Drab",
      "Antwarp Blue",
      "Vinaceous Tawny",
      "Andover Green",
    ],
  },
  {
    id: 245,
    colors: ["Oil Green", "Slate Color", "Dark Tyrian Blue", "Carmine Red"],
  },
  {
    id: 246,
    colors: ["Brick Red", "Corinthian Pink", "Sulphur Yellow", "Cinnamon Buff"],
  },
  {
    id: 247,
    colors: ["Raw Sienna", "Benzol Green", "Deep Lyons Blue", "Apricot Yellow"],
  },
  {
    id: 248,
    colors: ["Grayish Lavender", "Khaki", "Eosine Pink", "Dark Slate Purple"],
  },
  {
    id: 249,
    colors: ["Olive Ocher", "Dark Medici Blue", "Hay's Russet", "Ecru"],
  },
  {
    id: 250,
    colors: ["Pyrite Yellow", "Peach Red", "Sea Green", "Nile Blue"],
  },
  {
    id: 251,
    colors: ["Red", "Diamine Green", "Slate Color", "Yellow"],
  },
  {
    id: 252,
    colors: ["Eugenia Red", "Sulphine Yellow", "Green Blue", "Raw Sienna"],
  },
  {
    id: 253,
    colors: ["Apricot Orange", "Lemon Yellow", "Cotinga Purple", "Slate Color"],
  },
  {
    id: 254,
    colors: ["Laelia Pink", "Olive", "Corinthian Pink", "Sulphur Yellow"],
  },
  {
    id: 255,
    colors: ["Calamine Blue", "Black", "Pyrite Yellow", "Raw Sienna"],
  },
  {
    id: 256,
    colors: ["Black", "Orange", "Dull Viridian Green", "Vinaceous Cinnamon"],
  },
  {
    id: 257,
    colors: ["Blue", "Spectrum Red", "Aconite Violet", "Orange Yellow"],
  },
  {
    id: 258,
    colors: ["Pinkish Cinnamon", "Olive", "Pale Burnt Lake", "Antwarp Blue"],
  },
  {
    id: 259,
    colors: ["Green Blue", "Warm Gray", "Lemon Yellow", "Helvetia Blue"],
  },
  {
    id: 260,
    colors: ["Old Rose", "Sea Green", "Glaucous Green", "Vinaceous Cinnamon"],
  },
  {
    id: 261,
    colors: ["Warm Gray", "Red", "Pale Lemon Yellow", "Calamine Blue"],
  },
  {
    id: 262,
    colors: ["Ivory Buff", "Eugenia Red", "Cossack Green", "Citrine"],
  },
  {
    id: 263,
    colors: [
      "Pinkish Cinnamon",
      "Slate Color",
      "Burnt Sienna",
      "Turquoise Green",
    ],
  },
  {
    id: 264,
    colors: [
      "Corinthian Pink",
      "Cerulian Blue",
      "Red Orange",
      "Dark Greenish Glaucous",
    ],
  },
  {
    id: 265,
    colors: ["Olive Yellow", "Old Rose", "Dull Violet Black", "Apricot Yellow"],
  },
  {
    id: 266,
    colors: ["Spectrum Red", "Ivory Buff", "Rainette Green", "Benzol Green"],
  },
  {
    id: 267,
    colors: ["Blue", "Yellow Orange", "Benzol Green", "Cream Yellow"],
  },
  {
    id: 268,
    colors: ["Deep Slate Olive", "Light Brown Drab", "Nile Blue", "Raw Sienna"],
  },
  {
    id: 269,
    colors: ["Aconite Violet", "Pale Burnt Lake", "Raw Sienna", "Black"],
  },
  {
    id: 270,
    colors: ["Sulphur Yellow", "Eugenia Red", "Olive Green", "Cossack Green"],
  },
  {
    id: 271,
    colors: [
      "Cobalt Green",
      "Deep Slate Green",
      "Pomegranate Purple",
      "Green Blue",
    ],
  },
  {
    id: 272,
    colors: ["Salvia Blue", "Turquoise Green", "Orange", "Pale Lemon Yellow"],
  },
  {
    id: 273,
    colors: ["Pansy Purple", "Neutral Gray", "Hermosa Pink", "Sudan Brown"],
  },
  {
    id: 274,
    colors: ["Dark Citrine", "Light Mauve", "Peach Red", "Olympic Blue"],
  },
  {
    id: 275,
    colors: ["Etruscan Red", "Ecru", "Madder Brown", "Taupe Brown"],
  },
  {
    id: 276,
    colors: ["Seashell Pink", "Black", "Eosine Pink", "Yellow Green"],
  },
  {
    id: 277,
    colors: ["Spinel Red", "Dull Violet Black", "Olive", "Rosolane Purple"],
  },
  {
    id: 278,
    colors: ["Olive Ocher", "Dusky Green", "Cossack Green", "Cream Yellow"],
  },
  {
    id: 279,
    colors: ["Raw Sienna", "Dark Tyrian Blue", "Vinaceous Cinnamon", "Ecru"],
  },
  {
    id: 280,
    colors: ["Lincoln Green", "Taupe Brown", "Eugenia Red", "Laelia Pink"],
  },
  {
    id: 281,
    colors: [
      "Antwarp Blue",
      "Benzol Green",
      "Pale Lemon Yellow",
      "Cobalt Green",
    ],
  },
  {
    id: 282,
    colors: ["Lilac", "Maple", "Cobalt Green", "Eugenia Red"],
  },
  {
    id: 283,
    colors: ["Pale Burnt Lake", "Chromium Green", "Venice Green", "Ocher Red"],
  },
  {
    id: 284,
    colors: ["Eugenia Red", "Sea Green", "Apricot Yellow", "Dusky Green"],
  },
  {
    id: 285,
    colors: [
      "Light Brown Drab",
      "Peach Red",
      "Burnt Sienna",
      "Turquoise Green",
    ],
  },
  {
    id: 286,
    colors: ["Orange Yellow", "Peacock Blue", "Burnt Sienna", "Violet Blue"],
  },
  {
    id: 287,
    colors: [
      "Pale King's Blue",
      "Eosine Pink",
      "Pyrite Yellow",
      "Calamine Blue",
    ],
  },
  {
    id: 288,
    colors: ["Yellow Orange", "Taupe Brown", "Sepia", "Black"],
  },
  {
    id: 289,
    colors: [
      "Dull Violet Black",
      "Lemon Yellow",
      "Violet Blue",
      "Light Green Yellow",
    ],
  },
  {
    id: 290,
    colors: [
      "Lincoln Green",
      "Vistoris Lake",
      "Pale Lemon Yellow",
      "Cobalt Green",
    ],
  },
  {
    id: 291,
    colors: [
      "Calamine Blue",
      "Cobalt Green",
      "Sea Green",
      "Light Green Yellow",
    ],
  },
  {
    id: 292,
    colors: ["Pale Lemon Yellow", "Ecru", "Pinkish Cinnamon", "Isabella Color"],
  },
  {
    id: 293,
    colors: ["Raw Sienna", "Turquoise Green", "Artemisia Green", "Green"],
  },
  {
    id: 294,
    colors: ["Cossack Green", "Cream Yellow", "Salvia Blue", "Sulphur Yellow"],
  },
  { id: 295, colors: ["Cream Yellow", "Yellow", "Dull Violet Black", "Blue"] },
  {
    id: 296,
    colors: [
      "Pale Raw Umber",
      "Ochraceus Salmon",
      "Sulphur Yellow",
      "Slate Color",
    ],
  },
  {
    id: 297,
    colors: ["Burnt Sienna", "Yellow Orange", "Violet Blue", "Olive Green"],
  },
  {
    id: 298,
    colors: ["Lemon Yellow", "Peach Red", "Raw Sienna", "Black"],
  },
  {
    id: 299,
    colors: ["Oil Green", "Vinaceous Cinnamon", "Antwarp Blue", "Indian Lake"],
  },
  {
    id: 300,
    colors: [
      "Calamine Blue",
      "Cream Yellow",
      "Grenadine Pink",
      "Turquoise Green",
    ],
  },
  {
    id: 301,
    colors: ["Spectrum Red", "Ivory Buff", "Aconite Violet", "Rainette Green"],
  },
  {
    id: 302,
    colors: ["Cream Yellow", "Ecru", "Antwrap Blue", "Nile Blue"],
  },
  {
    id: 303,
    colors: ["Naples Yellow", "Peach Red", "Neutral Gray", "Deep Slate Olive"],
  },
  {
    id: 304,
    colors: ["Benzol Green", "Cream Yellow", "Dark Citrine", "Hay's Russet"],
  },
  {
    id: 305,
    colors: [
      "Pinkish Cinnamon",
      "Apricot Yellow",
      "Turquoise Green",
      "Citron Yellow",
    ],
  },
  {
    id: 306,
    colors: [
      "Dull Viridian Green",
      "Nile Blue",
      "Benzol Green",
      "Lemon Yellow",
    ],
  },
  {
    id: 307,
    colors: ["Cotinga Purple", "Grayish Lavender", "Carmine", "Aconite Violet"],
  },
  {
    id: 308,
    colors: ["English Red", "Fawn", "Cobalt Green", "Scarlet"],
  },
  {
    id: 309,
    colors: [
      "Golden Yellow",
      "Apricot Orange",
      "Vander Poel's Blue",
      "Violet Blue",
    ],
  },
  {
    id: 310,
    colors: ["Olive", "Pinkish Cinnamon", "Deep Slate Olive", "Sulphur Yellow"],
  },
  {
    id: 311,
    colors: [
      "Pompeian Red",
      "Dark Greenish Glaucous",
      "Cream Yellow",
      "Light Green Yellow",
    ],
  },
  {
    id: 312,
    colors: [
      "Burnt Sienna",
      "Artemisia Green",
      "Helvetia Blue",
      "Yellow Orange",
    ],
  },
  {
    id: 313,
    colors: ["Carmine", "Black", "Diamine Green", "Yellow"],
  },
  {
    id: 314,
    colors: [
      "Dusky Madder Violet",
      "Deep Lyons Blue",
      "Eosine Pink",
      "Hay's Russet",
    ],
  },
  {
    id: 315,
    colors: [
      "Golden Yellow",
      "Eupatorium Purple",
      "Sulphur Yellow",
      "Grenadine Pink",
    ],
  },
  {
    id: 316,
    colors: ["Red Violet", "Vandyke Red", "Dull Viridian Green", "Violet"],
  },
  {
    id: 317,
    colors: [
      "Turquoise Green",
      "Light Pinkish Cinnamon",
      "Lemon Yellow",
      "Ecru",
    ],
  },
  {
    id: 318,
    colors: [
      "Light Brownish Olive",
      "Deep Slate Green",
      "Dusky Green",
      "Blackish Olive",
    ],
  },
  {
    id: 319,
    colors: ["Apricot Yellow", "Yellow Orange", "Raw Sienna", "Cossack Green"],
  },
  {
    id: 320,
    colors: ["Oil Green", "Coral Red", "Light Glaucous Blue", "Sulphur Yellow"],
  },
  {
    id: 321,
    colors: [
      "Sulphur Yellow",
      "Salvia Blue",
      "Light Brown Drab",
      "Deep Slate Olive",
    ],
  },
  {
    id: 322,
    colors: ["Blue Violet", "Eupatorium Purple", "Brick Red", "Spectrum Red"],
  },
  {
    id: 323,
    colors: ["Cinnamon Buff", "Citron Yellow", "Black", "Madder Brown"],
  },
  {
    id: 324,
    colors: ["Pompeian Red", "Aconite Violet", "Olympic Blue", "Neutral Gray"],
  },
  {
    id: 325,
    colors: [
      "Deep Slate Green",
      "Naples Yellow",
      "Eugenia Red",
      "Yellow Ocher",
    ],
  },
  {
    id: 326,
    colors: ["Night Green", "Sulphur Yellow", "Peach Red", "Yellow Green"],
  },
  {
    id: 327,
    colors: ["Ecru", "Eosine Pink", "Grayish Lavender", "Raw Sienna"],
  },
  {
    id: 328,
    colors: [
      "Brick Red",
      "Light Porcelain Green",
      "Apricot Orange",
      "Vandyke Brown",
    ],
  },
  {
    id: 329,
    colors: [
      "Slate Color",
      "Cream Yellow",
      "Grayish Lavender",
      "Cotinga Purple",
    ],
  },
  {
    id: 330,
    colors: ["Nile Blue", "Salvia Blue", "Olive Buff", "Green Blue"],
  },
  {
    id: 331,
    colors: ["Light Mauve", "Violet", "Indian Lake", "Dull Violet Black"],
  },
  {
    id: 332,
    colors: ["Deep Slate Olive", "Dusky Green", "Coral Red", "Scarlet"],
  },
  {
    id: 333,
    colors: ["Cobalt Green", "Lemon Yellow", "Burnt Sienna", "Blue"],
  },
  {
    id: 334,
    colors: ["Olive", "Antwarp Blue", "Yellow Green", "Seashell Pink"],
  },
  {
    id: 335,
    colors: ["Vandyke Red", "Slate Color", "Yellow Orange", "Violet"],
  },
  {
    id: 336,
    colors: [
      "Hay's Russet",
      "Eosine Pink",
      "Pale Lemon Yellow",
      "Blackish Olive",
    ],
  },
  {
    id: 337,
    colors: ["Vistoris Lake", "Violet Carmine", "Black", "Laelia Pink"],
  },
  {
    id: 338,
    colors: ["Orange Yellow", "Grayish Lavender", "Dusky Green", "Carmine Red"],
  },
  {
    id: 339,
    colors: [
      "English Red",
      "Ochraceous Salmon",
      "Violet Blue",
      "Light Glaucous Blue",
    ],
  },
  {
    id: 340,
    colors: ["Peach Red", "Sea Green", "Black", "Neutral Gray"],
  },
  {
    id: 341,
    colors: [
      "Cossack Green",
      "Light Glaucous Blue",
      "Deep Slate Olive",
      "Grenadine Pink",
    ],
  },
  {
    id: 342,
    colors: [
      "Deep Slate Olive",
      "Cream Yellow",
      "Corinthian Pink",
      "Orange Citrine",
    ],
  },
  {
    id: 343,
    colors: [
      "Ivory Buff",
      "Deep Grayish Olive",
      "Vander Poel's Blue",
      "Burnt Sienna",
    ],
  },
  {
    id: 344,
    colors: ["Aconite Violet", "Cinnamon Buff", "Black", "Deep Lyons Blue"],
  },
  {
    id: 345,
    colors: ["Blue Violet", "Hay's Russet", "Nile Blue", "Venice Green"],
  },
  {
    id: 346,
    colors: [
      "Light Green Yellow",
      "Rosolane Purple",
      "Andover Green",
      "Turquoise Green",
    ],
  },
  {
    id: 347,
    colors: ["Sea Green", "Helvetia Blue", "Lilac", "Olive Yellow"],
  },
  {
    id: 348,
    colors: [
      "Cotinga Purple",
      "Cossack Green",
      "Deep Slate Olive",
      "Olive Buff",
    ],
  },
];

// Función auxiliar para convertir RGB a HEX
function rgbToHex(r, g, b) {
  return (
    "#" +
    [r, g, b]
      .map((x) => {
        const hex = x.toString(16);
        return hex.length === 1 ? "0" + hex : hex;
      })
      .join("")
  );
}

// Añadir HEX a cada color del libro
bookColors.forEach((color) => {
  color.hex = rgbToHex(...color.rgb);
});

// Normalización básica de nombres
function normalize(name) {
  if (!name && name !== "") return ""; // seguridad
  return name
    .toString()
    .normalize("NFKD") // normaliza acentos si los hubiera
    .replace(/['’`"]/g, "") // quita apóstrofes y comillas
    .replace(/[^a-z0-9\s-]/gi, "") // quita caracteres raros
    .replace(/\s+/g, " ") // colapsa múltiples espacios
    .trim()
    .toLowerCase();
}

// Levenshtein para sugerencias (implementación pequeña)
function levenshtein(a, b) {
  const m = a.length,
    n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
    }
  }
  return dp[m][n];
}

// // 1) Map de nombres de bookColors
// const bookNameToObj = new Map();
// for (const c of bookColors) {
//   const name = c && c.name ? c.name : "";
//   const key = normalize(name);
//   bookNameToObj.set(key, name); // guardamos el original
// }

// // 2) Recolectar colores usados en combinations y contar apariciones
// const usedCounts = new Map(); // keyNormalized -> { name: originalStr, count: n }
// for (const combo of combinations) {
//   if (!combo || !Array.isArray(combo.colors)) continue;
//   for (const raw of combo.colors) {
//     // protege contra valores no string
//     const original =
//       raw === undefined || raw === null ? String(raw) : raw.toString();
//     const key = normalize(original);
//     if (!usedCounts.has(key)) usedCounts.set(key, { name: original, count: 0 });
//     usedCounts.get(key).count++;
//   }
// }

// // 3) Detectar bookColors que NUNCA aparecen en combinations
// const missing = [];
// for (const [key, originalBookName] of bookNameToObj.entries()) {
//   if (!usedCounts.has(key)) {
//     missing.push(originalBookName);
//   }
// }

// // 4) Detectar colores en combinations que no están en bookColors (extras)
// const extras = [];
// for (const [key, { name: originalUsed }] of usedCounts.entries()) {
//   if (!bookNameToObj.has(key)) {
//     extras.push(originalUsed);
//   }
// }

// // 5) Generar sugerencias para extras (coincidencias cercanas)
// function suggestMatches(extraName, maxSuggestions = 3) {
//   const keyExtra = normalize(extraName);
//   const candidates = [];
//   for (const [bkKey, bkName] of bookNameToObj.entries()) {
//     const dist = levenshtein(keyExtra, bkKey);
//     candidates.push({ bkName, dist });
//   }
//   candidates.sort((a, b) => a.dist - b.dist);
//   return candidates
//     .slice(0, maxSuggestions)
//     .map((c) => `${c.bkName} (dist ${c.dist})`);
// }

// // 6) Mostrar resultados
// console.log("=== RESULTADOS DE LA COMPROBACIÓN ===");
// console.log("");
// console.log(`Total colores en bookColors: ${bookNameToObj.size}`);
// console.log(
//   `Total nombres distintos hallados en combinations: ${usedCounts.size}`
// );
// console.log("");

// console.log(
//   "1) Colores definidos en bookColors que NO aparecen en combinations (faltantes):"
// );
// if (missing.length === 0) {
//   console.log(
//     "  — Ninguno. Todos los colores de bookColors aparecen al menos una vez en combinations."
//   );
// } else {
//   missing.forEach((n) => console.log("  - " + n));
// }
// console.log("");

// console.log(
//   "2) Colores usados en combinations pero NO definidos en bookColors (extras):"
// );
// if (extras.length === 0) {
//   console.log(
//     "  — Ninguno. Todas las cadenas usadas en combinations existen en bookColors."
//   );
// } else {
//   extras.forEach((e) => {
//     const count = usedCounts.get(normalize(e))?.count ?? 0;
//     console.log(`  - "${e}"  — usado ${count} vez/veces`);
//     const s = suggestMatches(e);
//     if (s.length) console.log(`       → sugerencias: ${s.join(" / ")}`);
//   });
// }
// console.log("");

// // 7) (Opcional) Top 20 colores más usados en combinations
// console.log("3) Top 20 colores por frecuencia en combinations:");
// const freqList = Array.from(usedCounts.entries()).map(([k, v]) => ({
//   normalized: k,
//   name: v.name,
//   count: v.count,
// }));
// freqList.sort((a, b) => b.count - a.count);
// freqList.slice(0, 20).forEach((it, idx) => {
//   const existsInBook = bookNameToObj.has(it.normalized)
//     ? ""
//     : " (NO en bookColors)";
//   console.log(
//     `${String(idx + 1).padStart(2)}. ${it.name} — ${it.count}${existsInBook}`
//   );
// });

// console.log("\n--- FIN ---");
