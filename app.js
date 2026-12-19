const paths = {
  products: "public/assets/source/products/IMG_0599.jpeg",
  productsBoxes: "public/assets/source/products/IMG_0600.jpeg",
  mascara: "public/assets/source/other-products/IMG_0597.jpeg",
  morpheBrushes: "public/assets/source/face-and-brushes/0EAC5D9D-1279-487E-B971-16D4B82BEE94.jpeg",
  brushSet: "public/assets/source/face-and-brushes/2436AF9A-14B1-4959-A1AC-18A4846C3299.jpeg",
  face: "public/assets/source/face-and-brushes/IMG_0592.jpeg"
};

const faceGuides = {
  wholeFace: "public/assets/face-guides/whole-face.png",
  primer: "public/assets/face-guides/primer.png",
  concealer: "public/assets/face-guides/concealer.png",
  settingPowder: "public/assets/face-guides/setting-powder.png",
  contour: "public/assets/face-guides/contour.png",
  blush: "public/assets/face-guides/blush.png",
  bronzer: "public/assets/face-guides/bronzer.png",
  powderBlush: "public/assets/face-guides/powder-blush.png",
  highlighter: "public/assets/face-guides/highlighter.png",
  brows: "public/assets/face-guides/brows.png",
  lashCurler: "public/assets/face-guides/lash-curler.png",
  mascara: "public/assets/face-guides/mascara.png",
  lips: "public/assets/face-guides/lips.png",
  everydayConcealer: "public/assets/face-guides/everyday-concealer.png",
  everydayNoseContour: "public/assets/face-guides/everyday-nose-contour.png",
  homeTempleBronzer: "public/assets/face-guides/home-temple-bronzer.png",
  homeHighlighter: "public/assets/face-guides/home-highlighter.png",
  dateNightBronzer: "public/assets/face-guides/date-night-bronzer.png",
  dateNightHighlighter: "public/assets/face-guides/date-night-highlighter.png"
};

// Clean, individual product shots from the brands' online product pages.
const productImages = {
  glazingMilk: "public/assets/product-images/rhode-glazing-milk.png",
  faceLotion: "https://www.rhodeskin.com/cdn/shop/products/brc-2000x2000_1_480x480.png?v=1677822162",
  primer: "https://cdn.shopify.com/s/files/1/0661/2251/4520/files/82846_Closed_R_da7b8ca9-2bd8-4a61-b51c-fb11dc511da5.png?v=1778006929",
  skinTint: "public/assets/product-images/jung-saem-mool-cushion.png",
  concealer: "https://www.tower28beauty.com/cdn/shop/files/Swipe_20Serum_20Concealer_20_E2_80_94_C2_A001_3100a3f8-0eff-4bdf-811d-4d351c67fd02.webp?v=1762199919",
  settingPowder: "https://www.sephora.com/productimages/sku/s870618-main-zoom.jpg",
  contour: "https://www.dior.com/dw/image/v2/BGXS_PRD/on/demandware.static/-/Sites-master_dior/default/dw1349ee5f/Y0382001/Y0382001_C045300003_E01_RHC.jpg?sw=800",
  rhodeBlush: "https://www.rhodeskin.com/cdn/shop/files/tanline-main_e79dd56e-2264-4542-8247-40e659c3825b_480x480.png?v=1765924635",
  rhodeBronzer: "https://www.rhodeskin.com/cdn/shop/files/bake-main_480x480.png?v=1780103534",
  iliaBlush: "public/assets/product-images/ilia-powder-blush.png",
  diorHighlight: "https://media.johnlewiscontent.com/i/JohnLewis/111861964?%24background-off-white%24=&fmt=auto",
  settingSpray: "https://cdn.shopify.com/s/files/1/0661/2251/4520/files/84759_Open_A_V9_R.png?v=1776967370",
  browGel: "public/assets/product-images/elf-brow-gel.png",
  lashCurler: "public/assets/product-images/eyelash-curler.png",
  mascara: "public/assets/product-images/maybelline-sky-high-mascara.png",
  lip: "public/assets/product-images/estee-lauder-rose-lipstick.png"
};

const brushImages = {
  m105: "public/assets/brush-images/morphe-m105.png",
  m243: "public/assets/brush-images/morphe-m243.png",
  m104: "public/assets/brush-images/morphe-m104.png",
  calaNoseContour: "public/assets/brush-images/cala-concealer.png",
  calaBronzer: "public/assets/brush-images/cala-nose-contour.png",
  calaConcealer: "public/assets/brush-images/cala-bronzer.png"
};

const toolImages = {
  beautyBlender: "public/assets/tool-images/beauty-blender.png",
  powderPuff: "public/assets/tool-images/powder-puff.png"
};

const productCrops = {
  glazingMilk: { x: 76, y: 34, zoom: 4.2 },
  primer: { x: 69, y: 69, zoom: 4.5 },
  concealer: { x: 54, y: 69, zoom: 4.5 },
  blush: { x: 29, y: 69, zoom: 4.4 },
  powder: { x: 81, y: 56, zoom: 3.8 },
  brow: { x: 11, y: 39, zoom: 4.4 },
  mascara: { x: 50, y: 78, zoom: 2.5 },
  highlighter: { x: 43, y: 34, zoom: 4.5 },
  skinTint: { x: 43, y: 70, zoom: 4.4 },
  contour: { x: 29, y: 70, zoom: 4.4 },
  lip: { x: 89, y: 66, zoom: 4.2 }
};

const brushCrops = {
  blush: { x: 26, y: 52, zoom: 2.5 },
  foundation: { x: 48, y: 42, zoom: 7.5 },
  contour: { x: 73, y: 42, zoom: 4.7 },
  calaLarge: { x: 12, y: 45, zoom: 3.2 }
};

const overlay = {
  fullFace: `<path d="M2840 1030 C2390 1010 2040 1250 1910 1690 C1770 2160 1900 2670 2300 2980 C2550 3170 3130 3170 3380 2980 C3780 2670 3910 2160 3770 1690 C3640 1250 3290 1010 2840 1030Z" fill="#d9758f" fill-opacity=".18" stroke="#782f4a" stroke-width="34" stroke-dasharray="72 42"/>`,
  centerFace: `<g fill="#d9758f" fill-opacity=".3" stroke="#782f4a" stroke-width="30" stroke-dasharray="52 30"><ellipse cx="2840" cy="1280" rx="220" ry="125"/><path d="M2715 1680 Q2840 1620 2965 1680 L2975 2290 Q2840 2360 2705 2290Z"/><ellipse cx="2580" cy="2200" rx="120" ry="165"/><ellipse cx="3100" cy="2200" rx="120" ry="165"/><ellipse cx="2840" cy="2870" rx="250" ry="125"/></g>`,
  underEyes: `<path d="M2070 1875 Q2310 2020 2550 1885 Q2310 2070 2070 1875Z M3130 1885 Q3370 2020 3610 1875 Q3370 2070 3130 1885Z" fill="#ef9bad" fill-opacity=".42" stroke="#782f4a" stroke-width="26"/>`,
  cheeks: `<ellipse cx="2230" cy="2190" rx="265" ry="170" transform="rotate(-12 2230 2190)" fill="#e67286" fill-opacity=".44" stroke="#782f4a" stroke-width="28"/><ellipse cx="3450" cy="2190" rx="265" ry="170" transform="rotate(12 3450 2190)" fill="#e67286" fill-opacity=".44" stroke="#782f4a" stroke-width="28"/><path d="M2240 2170 Q2070 2060 1950 1940 M3440 2170 Q3610 2060 3730 1940" fill="none" stroke="#fff" stroke-width="30" stroke-linecap="round"/>`,
  powder: `<path d="M2070 1890 Q2310 2025 2550 1890 M3130 1890 Q3370 2025 3610 1890" fill="none" stroke="#e9c9af" stroke-width="80" stroke-linecap="round" opacity=".74"/><ellipse cx="2840" cy="1280" rx="220" ry="125" fill="#e9c9af" fill-opacity=".35" stroke="#9b6b4f" stroke-width="26" stroke-dasharray="48 32"/><path d="M2730 1680 Q2840 1635 2950 1680 L2960 2290 Q2840 2350 2720 2290Z" fill="#e9c9af" fill-opacity=".32" stroke="#9b6b4f" stroke-width="26" stroke-dasharray="48 32"/><ellipse cx="2840" cy="2870" rx="250" ry="115" fill="#e9c9af" fill-opacity=".35" stroke="#9b6b4f" stroke-width="26" stroke-dasharray="48 32"/>`,
  brows: `<path d="M2040 1480 Q2310 1320 2580 1450 M3100 1450 Q3370 1320 3640 1480" fill="none" stroke="#782f4a" stroke-width="52" stroke-linecap="round"/><path d="M2090 1430 L2160 1500 M2220 1380 L2280 1470 M2350 1370 L2410 1470 M3150 1430 L3220 1500 M3280 1380 L3340 1470 M3410 1370 L3470 1470" stroke="#f7c0cc" stroke-width="21" stroke-linecap="round"/>`,
  lashes: `<path d="M2050 1775 Q2310 1650 2580 1765 M3100 1765 Q3370 1650 3640 1775" fill="none" stroke="#782f4a" stroke-width="38" stroke-linecap="round"/><path d="M2110 1735 l-35 -105 M2210 1695 l-18 -118 M2320 1680 l8 -120 M2440 1705 l32 -108 M3580 1735 l35 -105 M3480 1695 l18 -118 M3370 1680 l-8 -120 M3250 1705 l-32 -108" stroke="#782f4a" stroke-width="21" stroke-linecap="round"/>`,
  glow: `<path d="M2020 2050 Q2240 1930 2470 1995 M3210 1995 Q3440 1930 3660 2050" fill="none" stroke="#d99c43" stroke-width="64" stroke-linecap="round" opacity=".72"/><path d="M2840 1750 L2840 2190" stroke="#f1c77d" stroke-width="42" stroke-linecap="round" opacity=".85"/><circle cx="2840" cy="2300" r="68" fill="#f1c77d" fill-opacity=".58" stroke="#a66b1f" stroke-width="22"/>`,
  lips: `<path d="M2530 2600 Q2840 2470 3150 2600 Q2840 2760 2530 2600Z" fill="#a84b64" fill-opacity=".56" stroke="#782f4a" stroke-width="30"/><path d="M2560 2600 Q2840 2660 3120 2600" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="22"/>`,
  nose: `<path d="M2605 1500 Q2725 1660 2725 2195 M3075 1500 Q2955 1660 2955 2195" fill="none" stroke="#8a593f" stroke-width="48" stroke-linecap="round" opacity=".72"/><path d="M2715 2250 Q2840 2300 2965 2250 M2760 2370 Q2840 2410 2920 2370" fill="none" stroke="#8a593f" stroke-width="42" stroke-linecap="round" opacity=".72"/><path d="M2840 1760 L2840 2190" stroke="#f7d8c9" stroke-width="30" stroke-linecap="round" opacity=".9"/>`,
  weddingGlow: `<path d="M2070 1540 Q2310 1440 2550 1500 M3130 1500 Q3370 1440 3610 1540" fill="none" stroke="#f2c56f" stroke-width="58" stroke-linecap="round" opacity=".82"/><path d="M2020 2050 Q2240 1930 2470 1995 M3210 1995 Q3440 1930 3660 2050" fill="none" stroke="#f2c56f" stroke-width="66" stroke-linecap="round" opacity=".82"/><path d="M2840 1740 L2840 2190" stroke="#f2c56f" stroke-width="44" stroke-linecap="round" opacity=".84"/><circle cx="2840" cy="2300" r="72" fill="#f2c56f" fill-opacity=".78" stroke="#a66b1f" stroke-width="22"/>`,
  facePerimeter: `<path d="M2840 1030 C2390 1010 2040 1250 1910 1690 C1770 2160 1900 2670 2300 2980 C2550 3170 3130 3170 3380 2980 C3780 2670 3910 2160 3770 1690 C3640 1250 3290 1010 2840 1030Z" fill="#d9758f" fill-opacity=".16" stroke="#782f4a" stroke-width="34" stroke-dasharray="72 42"/>`,
  weddingPrimer: `<g fill="#d9758f" fill-opacity=".32" stroke="#782f4a" stroke-width="28" stroke-dasharray="50 30"><ellipse cx="2840" cy="1280" rx="220" ry="125"/><path d="M2080 1880 Q2310 2015 2540 1885 Q2310 2060 2080 1880Z"/><path d="M3140 1885 Q3370 2015 3600 1880 Q3370 2060 3140 1885Z"/><path d="M2720 1690 Q2840 1635 2960 1690 L2970 2290 Q2840 2350 2710 2290Z"/><ellipse cx="2585" cy="2200" rx="120" ry="165"/><ellipse cx="3095" cy="2200" rx="120" ry="165"/><ellipse cx="2840" cy="2870" rx="250" ry="125"/></g>`,
  weddingConcealer: `<defs><marker id="concealerArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10Z" fill="#fff"/></marker></defs><g fill="#ef9bad" stroke="#782f4a" stroke-width="22"><circle cx="2140" cy="1950" r="45"/><circle cx="2320" cy="1920" r="45"/><circle cx="2500" cy="1950" r="45"/><circle cx="3180" cy="1950" r="45"/><circle cx="3360" cy="1920" r="45"/><circle cx="3540" cy="1950" r="45"/><circle cx="2840" cy="1260" r="48"/><circle cx="2840" cy="1810" r="44"/><circle cx="2840" cy="2130" r="44"/><circle cx="2840" cy="2810" r="48"/></g><path d="M2130 2045 Q2320 1880 2535 1885 M3545 2045 Q3360 1880 3145 1885" fill="none" stroke="#fff" stroke-width="28" stroke-linecap="round" marker-end="url(#concealerArrow)"/>`,
  weddingPowder: `<path d="M2070 1890 Q2310 2025 2550 1890 M3130 1890 Q3370 2025 3610 1890" fill="none" stroke="#e9c9af" stroke-width="82" stroke-linecap="round" opacity=".74"/><ellipse cx="2840" cy="1280" rx="220" ry="125" fill="#e9c9af" fill-opacity=".34" stroke="#9b6b4f" stroke-width="26" stroke-dasharray="48 32"/><path d="M2730 1680 Q2840 1635 2950 1680 L2960 2290 Q2840 2350 2720 2290Z" fill="#e9c9af" fill-opacity=".3" stroke="#9b6b4f" stroke-width="26" stroke-dasharray="48 32"/><ellipse cx="2840" cy="2870" rx="250" ry="115" fill="#e9c9af" fill-opacity=".34" stroke="#9b6b4f" stroke-width="26" stroke-dasharray="48 32"/>`,
  weddingContour: `<path d="M1870 2290 Q2160 2110 2480 2120 M3810 2290 Q3520 2110 3200 2120 M1930 2600 Q2170 2900 2490 3010 M3750 2600 Q3510 2900 3190 3010" fill="none" stroke="#7a4938" stroke-width="76" stroke-linecap="round" opacity=".76"/><path d="M2605 1500 Q2725 1660 2725 2195 M3075 1500 Q2955 1660 2955 2195 M2715 2250 Q2840 2300 2965 2250 M2760 2370 Q2840 2410 2920 2370" fill="none" stroke="#7a4938" stroke-width="50" stroke-linecap="round" opacity=".84"/>`,
  weddingBlush: `<ellipse cx="2230" cy="2190" rx="265" ry="170" transform="rotate(-12 2230 2190)" fill="#e67286" fill-opacity=".46" stroke="#782f4a" stroke-width="28"/><ellipse cx="3450" cy="2190" rx="265" ry="170" transform="rotate(12 3450 2190)" fill="#e67286" fill-opacity=".46" stroke="#782f4a" stroke-width="28"/><path d="M2240 2170 Q2070 2060 1950 1940 M3440 2170 Q3610 2060 3730 1940" fill="none" stroke="#fff" stroke-width="30" stroke-linecap="round"/>`,
  bronzer: `<path d="M2300 1170 Q2840 930 3380 1170" fill="none" stroke="#9a5c3d" stroke-width="112" stroke-linecap="round" opacity=".58"/><path d="M2020 1360 Q1870 1620 1940 1890 M3660 1360 Q3810 1620 3740 1890" fill="none" stroke="#9a5c3d" stroke-width="108" stroke-linecap="round" opacity=".58"/>`,
  powderBlush: `<ellipse cx="2230" cy="2190" rx="235" ry="145" transform="rotate(-12 2230 2190)" fill="#ee94a8" fill-opacity=".25" stroke="#8e3655" stroke-width="30" stroke-dasharray="45 28"/><ellipse cx="3450" cy="2190" rx="235" ry="145" transform="rotate(12 3450 2190)" fill="#ee94a8" fill-opacity=".25" stroke="#8e3655" stroke-width="30" stroke-dasharray="45 28"/>`,
  settingSpray: `<path d="M2840 1030 C2390 1010 2040 1250 1910 1690 C1770 2160 1900 2670 2300 2980 C2550 3170 3130 3170 3380 2980 C3780 2670 3910 2160 3770 1690 C3640 1250 3290 1010 2840 1030Z" fill="#79bdd2" fill-opacity=".12" stroke="#38798f" stroke-width="30" stroke-dasharray="42 42"/><g fill="#79bdd2" opacity=".8"><circle cx="2350" cy="1350" r="30"/><circle cx="2840" cy="1200" r="30"/><circle cx="3330" cy="1350" r="30"/><circle cx="2070" cy="1810" r="30"/><circle cx="2570" cy="1880" r="30"/><circle cx="3110" cy="1880" r="30"/><circle cx="3610" cy="1810" r="30"/><circle cx="2180" cy="2350" r="30"/><circle cx="2840" cy="2260" r="32"/><circle cx="3500" cy="2350" r="30"/><circle cx="2500" cy="2830" r="30"/><circle cx="3180" cy="2830" r="30"/></g>`,
  lashCurl: `<path d="M2050 1775 Q2310 1650 2580 1765 M3100 1765 Q3370 1650 3640 1775" fill="none" stroke="#782f4a" stroke-width="48" stroke-linecap="round"/><path d="M2080 1830 Q2310 1710 2550 1810 M3130 1810 Q3370 1710 3610 1830" fill="none" stroke="#f1b7c5" stroke-width="25" stroke-linecap="round"/>`
};

const atHomeSteps = [
  {
    category: "Prep",
    title: "Press in Rhode Glazing Milk",
    instruction: "Pour Rhode Glazing Milk into clean hands and press it slowly over the entire face. Leave it alone for about 30 seconds before continuing.",
    amount: "How much: one small splash for the whole face.",
    product: "Rhode Glazing Milk",
    productPhoto: productImages.glazingMilk,
    productImage: paths.productsBoxes,
    tool: "Clean hands",
    toolIcon: "👐",
    toolImage: paths.products,
    blendTitle: "No",
    blend: "No blending is needed after application.",
    overlay: overlay.fullFace
  },
  {
    category: "Prep",
    title: "Apply face lotion",
    instruction: "Smooth face lotion over the forehead, cheeks, nose, chin, and jaw. Massage gently until even.",
    amount: "How much: about a pea-sized amount for the face.",
    product: "Face lotion",
    productPhoto: "public/assets/products/generic-face-lotion.svg?v=2",
    productImage: paths.products,
    tool: "Clean hands",
    toolIcon: "👐",
    toolImage: paths.products,
    blendTitle: "No",
    blend: "No blending is needed after the lotion has been smoothed in.",
    overlay: overlay.fullFace
  },
  {
    category: "Prime",
    title: "Tap on e.l.f. primer",
    instruction: "Apply a thin layer of e.l.f. Power Grip Primer to the nose, center of the forehead, chin, beneath the eyes, and around the nose. Tap it into place and leave it alone for 30 seconds.",
    amount: "How much: one small pump.",
    product: "e.l.f. Power Grip Primer",
    productPhoto: productImages.primer,
    productImage: paths.products,
    tool: "Clean fingertips",
    toolIcon: "☝️",
    toolImage: paths.products,
    blendTitle: "No",
    blend: "No additional blending is needed after it has been tapped into place.",
    overlay: overlay.centerFace
  },
  {
    category: "Base",
    title: "Blend a thin layer of skin tint",
    instruction: "Dot skin tint across the forehead, cheeks, nose, and chin. Blend from the center outward and keep the layer thin at the hairline and jaw.",
    amount: "How much: one pump for the full face.",
    product: "JUNG SAEM MOOL Essential Skin Nuder Cushion",
    productPhoto: productImages.skinTint,
    productImage: paths.products,
    tool: "Morphe M104 foundation brush",
    toolImage: paths.morpheBrushes,
    blendTitle: "Yes: brush, then beauty blender",
    blend: "Spread with the M104, then bounce a damp beauty blender over the face to remove streaks.",
    overlay: overlay.fullFace
  },
  {
    category: "Concealer",
    title: "Conceal only where needed",
    instruction: "Place three tiny dots beneath each eye, leaving a small gap below the lower lash line. Add one tiny dot only to any other spot that needs covering.",
    amount: "How much: three dots beneath each eye and one tiny dot per correction spot.",
    product: "Tower 28 Swipe Serum Concealer",
    productPhoto: productImages.concealer,
    productImage: paths.products,
    tool: "Cala concealer brush + beauty blender",
    toolPhoto: brushImages.calaConcealer,
    toolImage: paths.brushSet,
    blendTitle: "Yes: damp beauty blender",
    blend: "Tap each dot upward toward the eye, then bounce over any corrected spots.",
    faceGuide: faceGuides.everydayConcealer,
    overlay: overlay.underEyes
  },
  {
    category: "Set",
    title: "Set the concealed and oily areas",
    instruction: "Blend the concealer smooth first. Tap the powder puff into Laura Mercier powder, work it into the back of your hand, then press beneath the eyes, around the nose, on the chin, and on any other oily areas.",
    amount: "How much: the puff should look almost clean after you work it into your hand.",
    product: "Laura Mercier Translucent Loose Setting Powder",
    productPhoto: productImages.settingPowder,
    productImage: paths.productsBoxes,
    tool: "Damp beauty blender + powder puff",
    toolImage: paths.brushSet,
    blendTitle: "Yes: blender first, puff second",
    blend: "Use the blender until concealer is smooth. Press and lift with the puff; do not drag.",
    overlay: overlay.powder
  },
  {
    category: "Contour",
    title: "Contour only the tip of the nose",
    instruction: "Use the Dior contour only around the tip of the nose to create a small button-nose shape. Do not contour the cheekbones, jaw, or upper bridge for this look.",
    amount: "How much: the lightest touch of contour.",
    product: "Dior Forever Skin Contour Stick",
    productPhoto: productImages.contour,
    productImage: paths.products,
    tool: "Small Cala nose contour brush",
    toolImage: paths.brushSet,
    blendTitle: "Yes: small contour brush",
    blend: "Soften the marks around the tip with the small Cala brush, then tap once with the beauty blender.",
    faceGuide: faceGuides.everydayNoseContour,
    overlay: overlay.nose
  },
  {
    category: "Blush",
    title: "Add Rhode blush",
    instruction: "Place Rhode blush on the cheeks, blending upward along the cheekbone while keeping most of the color on the apples of the cheeks.",
    amount: "How much: one light layer per cheek.",
    product: "Rhode cheek color, Tan Line",
    productPhoto: productImages.rhodeBlush,
    productImage: paths.productsBoxes,
    tool: "Morphe M105 blush brush",
    toolImage: paths.morpheBrushes,
    blendTitle: "Yes: blush brush",
    blend: "Tap upward with the M105 and soften every edge.",
    overlay: overlay.cheeks
  },
  {
    category: "Bronzer",
    title: "Warm only the temples",
    instruction: "Apply Rhode bronzer only at the two temples. Keep the center and top of the forehead clean.",
    amount: "How much: one very light layer at each temple.",
    product: "Rhode Pocket Bronze, Bake",
    productPhoto: productImages.rhodeBronzer,
    productImage: paths.products,
    tool: "Large Cala bronzer brush",
    toolImage: paths.brushSet,
    blendTitle: "Yes: large bronzer brush",
    blend: "Buff each temple in small circles until there is no visible edge.",
    faceGuide: faceGuides.homeTempleBronzer,
    overlay: overlay.bronzer
  },
  {
    category: "Highlight",
    title: "Highlight the cheeks and nose tip",
    instruction: "Tap Dior Forever Glow Maximizer only on the high point of each cheek and on the tip of the nose. Do not place it beneath the brows or along the bridge of the nose.",
    amount: "How much: one tiny touch for each cheek and the smallest dot for the nose tip.",
    product: "Dior Forever Glow Maximizer, 017 Nude",
    productPhoto: productImages.diorHighlight,
    productImage: paths.products,
    tool: "Clean fingertip",
    toolIcon: "☝️",
    toolImage: paths.products,
    blendTitle: "Yes: fingertip",
    blend: "Tap until the edges disappear without spreading the highlight beyond the marked points.",
    faceGuide: faceGuides.homeHighlighter,
    overlay: overlay.glow
  },
  {
    category: "Brows",
    title: "Brush the brows upward and shape",
    instruction: "Use e.l.f. clear brow gel to brush the front of each brow upward, then angle the hairs outward as you move toward the tail.",
    amount: "How much: wipe excess gel from the wand before touching the brows.",
    product: "e.l.f. Clear Brow & Lash Mascara",
    productPhoto: productImages.browGel,
    productImage: paths.products,
    tool: "Built-in brow spoolie",
    toolImage: paths.products,
    blendTitle: "No",
    blend: "No blending is needed after the brow gel. Shape the hairs during application, then leave them in place.",
    overlay: overlay.brows
  },
  {
    category: "Lashes",
    title: "Curl the upper lashes",
    instruction: "Open the lash curler, place the upper lashes gently inside at the roots, and squeeze softly. Repeat once at the middle of the lashes.",
    amount: "How much: two gentle squeezes per eye, never pull.",
    product: "Eyelash curler",
    productPhoto: productImages.lashCurler,
    productImage: paths.mascara,
    tool: "Eyelash curler",
    toolImage: productImages.lashCurler,
    blendTitle: "No",
    blend: "Curl before mascara only. Release the curler fully before moving it away from the eye.",
    overlay: overlay.lashCurl
  },
  {
    category: "Mascara",
    title: "Apply mascara",
    instruction: "Place the Maybelline Sky High wand at the roots of the upper lashes. Wiggle once, then pull upward through the tips. Separate any clumps while the mascara is still wet.",
    amount: "How much: one even coat; add a second coat only to the outer upper lashes.",
    product: "Maybelline Lash Sensational Sky High Mascara",
    productPhoto: productImages.mascara,
    productImage: paths.mascara,
    tool: "Mascara wand",
    toolImage: paths.mascara,
    blendTitle: "No",
    blend: "No blending is needed after application.",
    overlay: overlay.lashes
  },
  {
    category: "Set",
    title: "Mist the whole face",
    instruction: "Shake the e.l.f. setting spray. Close the eyes and mist evenly over the entire face from about six inches away. Let it air-dry without touching the face.",
    amount: "How much: two or three light sprays.",
    product: "e.l.f. Power Grip Dewy Setting Spray",
    productPhoto: productImages.settingSpray,
    productImage: paths.products,
    tool: "Built-in spray nozzle",
    toolIcon: "💦",
    toolImage: paths.products,
    blendTitle: "No",
    blend: "No blending is needed after spraying.",
    overlay: overlay.settingSpray
  }
];

const everydaySteps = [
  {
    category: "Skin tint",
    title: "Even the skin lightly",
    instruction: "Dot the skin tint across the forehead, cheeks, nose, and chin. Keep the layer sheer so natural skin still shows through.",
    amount: "How much: one small pump for the whole face.",
    product: "JUNG SAEM MOOL Essential Skin Nuder Cushion",
    productPhoto: productImages.skinTint,
    productImage: paths.products,
    tool: "Morphe M104 foundation brush",
    toolImage: paths.morpheBrushes,
    blendTitle: "Yes: brush, then beauty blender",
    blend: "Spread outward with the M104, then bounce a damp beauty blender over any streaks. Do not add a second layer unless truly needed.",
    overlay: overlay.fullFace
  },
  {
    category: "Concealer",
    title: "Add concealer only where needed",
    instruction: "Place three tiny dots beneath each eye, leaving a small gap below the lower lash line. Add one tiny dot only to any other spot that needs covering.",
    amount: "How much: three dots beneath each eye and one tiny dot per correction spot.",
    product: "Tower 28 Swipe Serum Concealer",
    productPhoto: productImages.concealer,
    productImage: paths.products,
    tool: "Cala concealer brush + beauty blender",
    toolPhoto: brushImages.calaConcealer,
    toolImage: paths.brushSet,
    blendTitle: "Yes: damp beauty blender",
    blend: "Tap each dot upward toward the eye, then bounce over any corrected spots. Do not add concealer anywhere else.",
    faceGuide: faceGuides.everydayConcealer,
    overlay: overlay.underEyes
  },
  {
    category: "Blush",
    title: "Tap on Rhode blush",
    instruction: "Place the Rhode blush in Tan Line on the high, outer half of each cheek. Keep it soft and lifted rather than bringing it close to the nose.",
    amount: "How much: one light tap per cheek.",
    product: "Rhode cheek color, Tan Line",
    productPhoto: productImages.rhodeBlush,
    productImage: paths.productsBoxes,
    tool: "Morphe M105 blush brush",
    toolImage: paths.morpheBrushes,
    blendTitle: "Yes: blush brush",
    blend: "Tap upward toward the temples with the M105. Use the clean edge of the brush to soften the outline.",
    overlay: overlay.cheeks
  },
  {
    category: "Contour",
    title: "Add a little nose contour",
    instruction: "Draw two short, thin lines down the sides of the nose. Add one short line across the nose just above the tip and one curved line beneath the tip to create a button-nose shape. Do not extend the side lines up to the brows.",
    amount: "How much: barely touch the product before applying, this should look like a soft shadow.",
    product: "Dior Forever Skin Contour Stick",
    productPhoto: productImages.contour,
    productImage: paths.products,
    tool: "Small Cala nose contour brush",
    toolImage: paths.morpheBrushes,
    blendTitle: "Yes: small contour brush",
    blend: "Use the small Cala nose contour brush to soften each line while keeping the button-nose shape visible. Finish by tapping once with the beauty blender so no hard edge remains.",
    faceGuide: faceGuides.everydayNoseContour,
    overlay: overlay.nose
  },
  {
    category: "Brows",
    title: "Brush the brows upward and shape",
    instruction: "Use e.l.f. clear brow gel to brush the front of each brow upward, then angle the hairs outward as you move toward the tail.",
    amount: "How much: wipe excess gel from the wand before touching the brows.",
    product: "e.l.f. Clear Brow & Lash Mascara",
    productPhoto: productImages.browGel,
    productImage: paths.products,
    tool: "Built-in brow spoolie",
    toolImage: paths.products,
    blendTitle: "No",
    blend: "No blending is needed after the brow gel. Shape the hairs during application, then leave them in place.",
    overlay: overlay.brows
  },
  {
    category: "Optional lip",
    title: "Optional: finish with a light or sheer lip",
    instruction: "If you want a little more color, apply a light or sheer rose lip color from the center of the lips outward. Keep the outline soft and skip this step if you prefer.",
    amount: "How much: one sheer layer.",
    product: "A rose colored lipstick",
    productPhoto: productImages.lip,
    productImage: paths.products,
    tool: "Clean fingertip",
    toolImage: paths.products,
    blendTitle: "Yes: fingertip",
    blend: "Tap around the edges, blot once, and add one final touch of lipstick only at the center of the lips.",
    overlay: overlay.lips
  }
];

const legacyWeddingSteps = [
  {
    category: "Prep",
    title: "Press in the glazing milk",
    instruction: "Press Rhode Glazing Milk over the whole face with clean hands. Concentrate on the cheeks and forehead until the skin looks comfortable and hydrated, then leave it alone for about 30 seconds.",
    amount: "How much: one small splash for the whole face.",
    product: "Rhode Glazing Milk",
    productPhoto: productImages.glazingMilk,
    productImage: paths.productsBoxes,
    tool: "Clean fingertips",
    toolImage: paths.products,
    blendTitle: "No",
    blend: "No blending is needed after application.",
    overlay: overlay.fullFace
  },
  {
    category: "Prime",
    title: "Help the full look last",
    instruction: "Smooth a thin layer of e.l.f. Power Grip Primer over the center of the face, beside the nose, and across the chin. Avoid the eyelids. Tap the final layer into place, then leave it alone for 30 seconds.",
    amount: "How much: one small pump.",
    product: "e.l.f. Power Grip Primer",
    productImage: paths.products,
    tool: "Clean fingertips",
    toolImage: paths.products,
    blendTitle: "No",
    blend: "No additional blending is needed after it has been tapped into place.",
    overlay: overlay.centerFace
  },
  {
    category: "Base",
    title: "Build an even skin tint",
    instruction: "Dot the skin tint across the face. Spread it from the center outward, keeping the layer thinner around the hairline and jaw.",
    amount: "How much: one pump first; add only half a pump if more coverage is needed.",
    product: "JUNG SAEM MOOL Essential Skin Nuder Cushion",
    productPhoto: productImages.skinTint,
    productImage: paths.products,
    tool: "Morphe M104 foundation brush",
    toolImage: paths.morpheBrushes,
    blendTitle: "Yes: damp beauty blender",
    blend: "Blend with the M104, then bounce a damp beauty blender over the whole face to remove streaks.",
    overlay: overlay.fullFace
  },
  {
    category: "Conceal",
    title: "Brighten and perfect",
    instruction: "Add Tower 28 concealer beneath the eyes and on any spot that still shows through the tint. Keep the dots small. Leave stubborn spots alone for ten seconds before blending.",
    amount: "How much: two or three dots under each eye, plus only what is needed elsewhere.",
    product: "Tower 28 concealer",
    productImage: paths.products,
    tool: "Cala concealer brush + beauty blender",
    toolPhoto: brushImages.calaConcealer,
    toolImage: paths.brushSet,
    blendTitle: "Yes: beauty blender",
    blend: "Bounce from the outer edge inward.",
    overlay: overlay.underEyes
  },
  {
    category: "Contour",
    title: "Shape the nose softly",
    instruction: "Draw two very thin contour lines down the sides of the nose and a tiny curve beneath the tip. Keep both lines close to the center.",
    amount: "How much: the lightest touch of the brown contour stick.",
    product: "Dior Forever Skin Contour Stick",
    productPhoto: productImages.contour,
    productImage: paths.products,
    tool: "Small Cala nose contour brush",
    toolImage: paths.morpheBrushes,
    blendTitle: "Yes: contour brush, then blender",
    blend: "Blend inward with the M243, then tap once over each side with the beauty blender.",
    overlay: overlay.nose
  },
  {
    category: "Cheeks",
    title: "Add the Rhode blush",
    instruction: "Place Rhode Tan Line on the upper outer cheeks, then bring the smallest leftover amount toward the apples for a warm wedding flush.",
    amount: "How much: one tap per cheek, then build slowly.",
    product: "Rhode cheek color, Tan Line",
    productImage: paths.productsBoxes,
    tool: "Morphe M105 blush brush",
    toolImage: paths.morpheBrushes,
    blendTitle: "Yes: blush brush",
    blend: "Tap upward toward the temples. Use a clean edge of the brush to soften the border.",
    overlay: overlay.cheeks
  },
  {
    category: "Set",
    title: "Lock in the base",
    instruction: "Press Laura Mercier Translucent Loose Setting Powder beneath the eyes, around the nose, across the forehead, and lightly on the chin. Leave it in place for ten seconds, then sweep away excess with the large blending brush.",
    amount: "How much: a thin veil; tap the excess from the puff first.",
    product: "Laura Mercier translucent setting powder",
    productImage: paths.productsBoxes,
    tool: "Powder puff",
    toolImage: paths.brushSet,
    blendTitle: "Yes: large Cala brush",
    blend: "Sweep away excess with the large blending brush.",
    overlay: overlay.powder
  },
  {
    category: "Brows",
    title: "Lift and define the brows",
    instruction: "Brush the e.l.f. brow product upward at the front and outward through each tail. Keep the inner corners lighter than the ends.",
    amount: "How much: wipe the wand before applying.",
    product: "e.l.f. Clear Brow & Lash Mascara",
    productPhoto: productImages.browGel,
    productImage: paths.products,
    tool: "Built-in brow brush",
    toolImage: paths.products,
    blendTitle: "No",
    blend: "Comb through once with the clean side if any area looks too dark.",
    overlay: overlay.brows
  },
  {
    category: "Eyes",
    title: "Open the eyes with mascara",
    instruction: "Apply Maybelline Sky High mascara from the roots of the upper lashes to the tips. Use the leftover product on the outer lower lashes.",
    amount: "How much: one full coat; add a second only to the outer upper lashes.",
    product: "Maybelline Sky High mascara",
    productPhoto: productImages.mascara,
    productImage: paths.mascara,
    tool: "Mascara wand",
    toolImage: paths.mascara,
    blendTitle: "No",
    blend: "Separate any clumps while the mascara is still wet.",
    overlay: overlay.lashes
  },
  {
    category: "Lips",
    title: "Add the rose lip",
    instruction: "Apply a rose lip color across the lips, beginning at the center and moving outward. Keep the outline soft rather than sharply drawn.",
    amount: "How much: one even layer, blotted once.",
    product: "A rose colored lipstick",
    productPhoto: productImages.lip,
    productImage: paths.products,
    tool: "Clean fingertip",
    toolImage: paths.products,
    blendTitle: "Yes: fingertip",
    blend: "Tap around the edges, blot once, and add one final touch of lipstick again only at the center of the lips.",
    overlay: overlay.lips
  },
  {
    category: "Highlight",
    title: "Place the Dior glow precisely",
    instruction: "Using a fingertip, tap Dior Forever Glow Maximizer directly under each brow, along the high points of both cheeks, down the bridge of the nose, and onto the tip of the nose.",
    amount: "How much: one tiny dot shared between both brows and cheeks, plus the smallest touch for the nose.",
    product: "Dior Forever Glow Maximizer, 017 Nude",
    productPhoto: productImages.diorHighlight,
    productImage: paths.products,
    tool: "Ring finger",
    toolImage: paths.products,
    blendTitle: "Yes: fingertip only",
    blend: "Tap each area until the edges disappear. Do not swipe, and do not bring the cheek highlight close to the center of the face.",
    overlay: overlay.weddingGlow
  }
];

const weddingSteps = [
  {
    category: "Prep",
    title: "Press in Rhode Glazing Milk",
    instruction: "Shake the bottle, pour Rhode Glazing Milk into clean hands, and press it over the entire face. Do not rub quickly; use slow, flat presses.",
    amount: "How much: one generous splash for the face and neck.",
    product: "Rhode Glazing Milk",
    productPhoto: productImages.glazingMilk,
    productImage: paths.products,
    tool: "Clean hands",
    toolImage: paths.products,
    toolIcon: "👐",
    blendTitle: "No",
    blend: "No blending is needed after application.",
    overlay: overlay.facePerimeter
  },
  {
    category: "Moisturize",
    title: "Apply face lotion, then wait",
    instruction: "Smooth face lotion over the entire face, including the forehead, cheeks, nose, chin, and along the jaw. Keep it out of the eyes. Massage gently until even, then wait 2 full minutes before applying primer.",
    amount: "How much: about a pea-sized amount.",
    product: "Face lotion",
    productPhoto: "public/assets/products/generic-face-lotion.svg?v=2",
    productImage: paths.products,
    tool: "Clean fingertips",
    toolImage: paths.products,
    blendTitle: "No",
    blend: "No blending is needed after application.",
    overlay: overlay.facePerimeter
  },
  {
    category: "Prime",
    title: "Tap on e.l.f. primer, then wait",
    instruction: "Apply a thin layer of e.l.f. Power Grip Primer only on the center of the forehead, down the nose, around both sides of the nose, beneath the eyes, and on the chin. Smooth it once, tap it in, then wait 2 full minutes before applying the skin tint.",
    amount: "How much: one small pump. A thin layer is enough.",
    product: "e.l.f. Power Grip Primer",
    productPhoto: productImages.primer,
    productImage: paths.products,
    tool: "Clean fingertips",
    toolImage: paths.products,
    blendTitle: "No",
    blend: "No additional blending is needed after it has been tapped into place.",
    overlay: overlay.weddingPrimer
  },
  {
    category: "Base",
    title: "Blend a thin layer of skin tint",
    instruction: "Dot skin tint across the forehead, both cheeks, the nose, and chin. Blend from the center outward and keep the layer thin at the hairline and jaw.",
    amount: "How much: one pump for the full face; add only where more coverage is needed.",
    product: "JUNG SAEM MOOL Essential Skin Nuder Cushion",
    productPhoto: productImages.skinTint,
    productImage: paths.products,
    tool: "Morphe M104 foundation brush",
    toolImage: paths.morpheBrushes,
    blendTitle: "Yes: brush, then beauty blender",
    blend: "Spread with the M104, then bounce a damp beauty blender over the whole face to remove streaks.",
    overlay: overlay.facePerimeter
  },
  {
    category: "Conceal",
    title: "Place concealer below the eyes and on corrections",
    instruction: "Place three tiny dots below each eye, leaving a small gap beneath the lower lash line. Add a tiny amount through the T-zone: the center of the forehead and down the nose, and on the chin. Add one tiny dot only to any other spot that needs correcting.",
    amount: "How much: three dots per eye and one tiny dot per correction area.",
    product: "Tower 28 Swipe Serum Concealer",
    productPhoto: productImages.concealer,
    productImage: paths.products,
    tool: "Cala concealer brush + beauty blender",
    toolPhoto: brushImages.calaConcealer,
    toolImage: paths.brushSet,
    toolIcon: "💧",
    blendTitle: "Yes: damp beauty blender",
    blend: "Bounce each dot upward toward the eye, then tap out the T-zone and chin. Never swipe, and do not place fresh concealer directly against the lower lash line.",
    overlay: overlay.weddingConcealer
  },
  {
    category: "Set",
    title: "Blend concealer, then press in powder",
    instruction: "First bounce the beauty blender over every concealed area. Tap the powder puff into Laura Mercier powder, work the powder into the back of your hand, then press it beneath the eyes, through the T-zone, on the chin, on corrected spots, and on any other oily areas.",
    amount: "How much: the puff should look almost clean after you work it into your hand.",
    product: "Laura Mercier Translucent Loose Setting Powder",
    productPhoto: productImages.settingPowder,
    productImage: paths.productsBoxes,
    tool: "Damp beauty blender + powder puff",
    toolImage: paths.brushSet,
    blendTitle: "Yes: blender first, puff second",
    blend: "Use the blender until concealer is smooth. With the puff, press and lift; never drag powder across the skin.",
    overlay: overlay.weddingPowder
  },
  {
    category: "Contour",
    title: "Map the cheekbones, jaw, and button nose",
    instruction: "Draw contour under each cheekbone and along the jaw. On the nose, draw two thin lines that connect upward toward the inner brows, one line across the nose, and one short line underneath the tip.",
    amount: "How much: one thin pass for every line, do not build yet.",
    product: "Dior Forever Skin Contour Stick",
    productPhoto: productImages.contour,
    productImage: paths.products,
    tool: "Morphe M243 + small Cala nose contour brush",
    toolImage: paths.morpheBrushes,
    blendTitle: "Yes: M243, small Cala brush, then blender",
    blend: "Blend the cheek and jaw lines with the Morphe M243. Use the smaller Cala contour brush only on the nose, following the marks. Finish by bouncing a beauty blender over every edge.",
    overlay: overlay.weddingContour
  },
  {
    category: "Blush",
    title: "Build Rhode blush from the hand",
    instruction: "Swipe Rhode blush across the back of your hand. Load the blush brush there, then tap onto the apples of the cheeks and blend upward along the cheekbones.",
    amount: "How much: start with one swipe shared between both cheeks.",
    product: "Rhode Pocket Blush, Tan Line",
    productPhoto: productImages.rhodeBlush,
    productImage: paths.productsBoxes,
    tool: "Morphe M105 blush brush",
    toolImage: paths.morpheBrushes,
    blendTitle: "Yes: focus on the apples, then lift",
    blend: "Use gentle tapping on the roundest part of each cheek, then sweep the leftover color upward along the cheekbone.",
    overlay: overlay.weddingBlush
  },
  {
    category: "Bronzer",
    title: "Warm the temples and forehead",
    instruction: "Apply Rhode bronzer at both temples and in a soft band across the very top of the forehead, close to the hairline.",
    amount: "How much: one light layer; keep the center of the forehead sheer.",
    product: "Rhode Pocket Bronze, Bake",
    productPhoto: productImages.rhodeBronzer,
    productImage: paths.products,
    tool: "Large Cala bronzer brush",
    toolImage: paths.brushSet,
    blendTitle: "Yes: large bronzer brush",
    blend: "Buff in small circles at the temples and sweep across the hairline until there is no visible edge.",
    overlay: overlay.bronzer
  },
  {
    category: "Powder blush",
    title: "Set the blush very lightly",
    instruction: "Place the ILIA powder blush directly over the Rhode blush that is already on the cheeks. Keep this layer very light.",
    amount: "How much: touch the brush to the powder once, then tap off nearly all of it.",
    product: "ILIA Soft Focus Blurring Blush, Glimpse",
    productPhoto: productImages.iliaBlush,
    productImage: paths.products,
    tool: "Morphe M105 blush brush",
    toolImage: paths.morpheBrushes,
    blendTitle: "Yes: one soft veil",
    blend: "Tap once over each cheek and stop. Do not pull this layer closer to the nose.",
    overlay: overlay.powderBlush
  },
  {
    category: "Highlight",
    title: "Tap Dior highlight onto the exact high points",
    instruction: "With a fingertip, tap Dior Forever Glow Maximizer directly under each brow, on the high points of both cheeks, down the bridge of the nose, and on the tip of the nose.",
    amount: "How much: one tiny dot shared between both brows and cheeks, plus the smallest touch for the nose.",
    product: "Dior Forever Glow Maximizer, 017 Nude",
    productPhoto: productImages.diorHighlight,
    productImage: paths.products,
    tool: "Ring finger",
    toolImage: paths.products,
    blendTitle: "Yes: fingertip only",
    blend: "Tap until every edge disappears. Do not swipe and do not bring cheek highlight toward the center of the face.",
    overlay: overlay.weddingGlow
  },
  {
    category: "Set",
    title: "Mist the whole face",
    instruction: "Shake the e.l.f. setting spray. Close the eyes and mist evenly over the entire face from about six inches away. Let the mist air-dry completely without touching the face.",
    amount: "How much: three to four light sprays in an X and T pattern.",
    product: "e.l.f. Power Grip Dewy Setting Spray",
    productPhoto: productImages.settingSpray,
    productImage: paths.products,
    tool: "Built-in spray nozzle",
    toolImage: paths.products,
    toolIcon: "💦",
    blendTitle: "No",
    blend: "No blending is needed after spraying.",
    overlay: overlay.settingSpray
  },
  {
    category: "Brows",
    title: "Brush brows upward and shape",
    instruction: "Use e.l.f. clear brow gel to brush the front of each brow upward, then angle the hairs outward as you move toward the tail.",
    amount: "How much: wipe excess gel from the wand first.",
    product: "e.l.f. Clear Brow & Lash Mascara",
    productPhoto: productImages.browGel,
    productImage: paths.products,
    tool: "Built-in brow spoolie",
    toolImage: paths.products,
    blendTitle: "No",
    blend: "No blending is needed after the brow gel. Shape the hairs during application, then leave them in place.",
    overlay: overlay.brows
  },
  {
    category: "Lashes",
    title: "Curl the lashes",
    instruction: "Open the lash curler, place the upper lashes gently inside at the roots, and squeeze softly. Repeat once at the middle of the lashes.",
    amount: "How much: two gentle squeezes per eye, never pull.",
    product: "Eyelash curler",
    productPhoto: productImages.lashCurler,
    productImage: paths.mascara,
    tool: "Eyelash curler",
    toolImage: productImages.lashCurler,
    blendTitle: "No",
    blend: "Curl before mascara only. Release the curler fully before moving it away from the eye.",
    overlay: overlay.lashCurl
  },
  {
    category: "Mascara",
    title: "Apply mascara",
    instruction: "Place the Maybelline Sky High wand at the roots of the upper lashes. Wiggle once, then pull upward through the tips. Separate any clumps while the mascara is still wet, then let the first eye dry before looking downward.",
    amount: "How much: one even coat; add a second coat only to the outer upper lashes.",
    product: "Maybelline Lash Sensational Sky High Mascara",
    productPhoto: productImages.mascara,
    productImage: paths.mascara,
    tool: "Mascara wand",
    toolImage: paths.mascara,
    blendTitle: "No",
    blend: "No blending is needed after application.",
    overlay: overlay.lashes
  },
  {
    category: "Lips",
    title: "Finish with the rose lip",
    instruction: "Apply a rose lip color across the lips, beginning at the center and moving outward. Keep the outline soft rather than sharply drawn.",
    amount: "How much: one even layer, then blot once.",
    product: "A rose colored lipstick",
    productPhoto: productImages.lip,
    productImage: paths.products,
    tool: "Clean fingertip",
    toolImage: paths.products,
    blendTitle: "Yes: fingertip",
    blend: "Tap around the edges, blot once, and add one final touch of lipstick again only at the center of the lips.",
    overlay: overlay.lips
  }
];

const dateNightGirlsNightSteps = weddingSteps.map((step) => {
  if (step.category === "Bronzer") {
    return {
      ...step,
      title: "Warm the face and softly define the eyes",
      instruction: "Apply Rhode bronzer at both temples and in a soft band across the top of the forehead. With the leftover product, sweep it across each eyelid and extend it diagonally outward toward the temple.",
      amount: "How much: one light layer on the face, then use only what remains on the brush for the eyelids.",
      blendTitle: "Yes: large bronzer brush",
      blend: "Buff the temples and hairline first. On the eyes, use soft outward strokes and keep the edges diffused.",
      faceGuide: faceGuides.dateNightBronzer,
      overlay: overlay.bronzer
    };
  }
  if (step.category === "Highlight") {
    return {
      ...step,
      title: "Highlight the face and eyelids",
      instruction: "Tap Dior Forever Glow Maximizer beneath each brow, on the high points of both cheeks, down the bridge and onto the tip of the nose, and lightly across each eyelid.",
      amount: "How much: one tiny dot shared between both brows and cheeks, the smallest touch for the nose, and a trace across each eyelid.",
      blendTitle: "Yes: fingertip only",
      blend: "Tap until every edge disappears. Keep the eyelid layer sheer and do not bring the cheek highlight toward the center of the face.",
      faceGuide: faceGuides.dateNightHighlighter,
      overlay: overlay.weddingGlow
    };
  }
  if (step.category === "Lips") {
    return {
      ...step,
      title: "Finish with a bolder lip",
      instruction: "Apply a slightly darker rose, berry, or plum lip color across the lips, beginning at the center and moving outward. Keep the outline soft rather than sharply drawn.",
      amount: "How much: one even layer, then blot once.",
      product: "A darker rose, berry, or plum lipstick",
      blend: "Tap around the edges, blot once, and add one final touch of lipstick only at the center of the lips."
    };
  }
  return { ...step };
});

const tutorials = {
  atHome: {
    name: "At-Home Get-Together",
    steps: atHomeSteps,
    cover: "public/assets/covers/at-home-get-together.png",
    finishTitle: "Fresh, warm, and ready for company.",
    finishDescription: "The finished look layers a hydrated base with precise concealer, soft blush, temple bronzer, nose-tip contour, cheek-and-tip highlight, and setting spray."
  },
  everyday: {
    name: "Everyday Wear",
    steps: everydaySteps,
    cover: "public/assets/covers/everyday-wear.png",
    finishTitle: "Easy, polished, and still completely natural.",
    finishDescription: "A sheer skin tint, light under-eye concealer, soft Rhode blush, subtle button-nose contour, tidy brows, and an optional sheer lip."
  },
  wedding: {
    name: "Wedding",
    steps: weddingSteps,
    cover: "public/assets/covers/wedding-antique-rose.png",
    finishTitle: "Polished, luminous, and wedding ready.",
    finishDescription: "The complete routine gives the base staying power, softly defines the features, and places the Dior glow exactly on the brows, cheeks, and nose."
  },
  dateNightGirlsNight: {
    name: "Date Night / Girls Night",
    steps: dateNightGirlsNightSteps,
    cover: "public/assets/covers/night-out-champagne-shimmer.png",
    finishTitle: "Warm, glowing, and ready for the night.",
    finishDescription: "The complete look pairs a polished base with bronzed eyes, luminous eyelids, softly defined features, lashes, and a bolder lip."
  }
};

const $ = (id) => document.getElementById(id);
let currentStep = 0;
let activeTutorialKey = "atHome";

const accessSessionKey = "moms-makeup-guide-unlocked";
const accessPasswordHash = "6aa6abee0cc42dcb315a5bdb715156b0dccb3a7073e8a8452c80ca7595484dbd";

async function hashAccessPassword(value) {
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function unlockSite() {
  sessionStorage.setItem(accessSessionKey, "yes");
  document.body.classList.remove("is-locked");
  $("lockScreen").hidden = true;
  $("passwordError").hidden = true;
  $("sitePassword").value = "";
  $("sitePassword").type = "password";
  $("eyeOpenIcon").hidden = false;
  $("eyeClosedIcon").hidden = true;
  $("togglePassword").setAttribute("aria-pressed", "false");
  $("togglePassword").setAttribute("aria-label", "Show password");
  $("homeButton").focus({ preventScroll: true });
}

$("togglePassword").addEventListener("click", () => {
  const passwordInput = $("sitePassword");
  const willShow = passwordInput.type === "password";
  passwordInput.type = willShow ? "text" : "password";
  $("eyeOpenIcon").hidden = willShow;
  $("eyeClosedIcon").hidden = !willShow;
  $("togglePassword").setAttribute("aria-pressed", String(willShow));
  $("togglePassword").setAttribute("aria-label", willShow ? "Hide password" : "Show password");
  passwordInput.focus();
});

$("unlockForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const passwordInput = $("sitePassword");
  const submittedHash = await hashAccessPassword(passwordInput.value);

  if (submittedHash === accessPasswordHash) {
    unlockSite();
    return;
  }

  $("passwordError").hidden = false;
  passwordInput.value = "";
  passwordInput.focus();
});

if (sessionStorage.getItem(accessSessionKey) === "yes") {
  unlockSite();
} else {
  requestAnimationFrame(() => $("sitePassword").focus());
}

function showView(view) {
  $("homeView").hidden = view !== "home";
  $("tutorialView").hidden = view !== "tutorial";
  $("finishView").hidden = view !== "finish";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function productDisplay(step) {
  if (step.productIcon) return { icon: step.productIcon };
  if (step.productPhoto) return { source: step.productPhoto, fit: "contain" };
  const name = step.product.toLowerCase();
  if (name.includes("glazing milk")) return { source: productImages.glazingMilk, fit: "contain" };
  if (name.includes("power grip")) return { source: paths.products, focus: productCrops.primer };
  if (name.includes("tower 28")) return { source: paths.products, focus: productCrops.concealer };
  if (name.includes("rhode cheek")) return { source: paths.products, focus: productCrops.blush };
  if (name.includes("laura mercier")) return { source: paths.productsBoxes, focus: productCrops.powder };
  if (name.includes("brow") && !name.includes("brown")) return { source: productImages.browGel, fit: "contain" };
  if (name.includes("mascara")) return { source: productImages.mascara, fit: "contain" };
  if (name.includes("dior")) return { source: paths.products, focus: productCrops.highlighter };
  if (name.includes("jung saem mool") || name.includes("skin tint") || name.includes("skin nuder")) return { source: productImages.skinTint, fit: "contain" };
  if (name.includes("contour")) return { source: paths.products, focus: productCrops.contour };
  if (name.includes("ilia")) return { source: productImages.iliaBlush, fit: "contain" };
  if (name.includes("eyelash curler")) return { source: productImages.lashCurler, fit: "contain" };
  if (name.includes("lipstick")) return { source: productImages.lip, fit: "contain" };
  return { source: step.productImage, focus: null };
}

function toolDisplay(step) {
  const name = step.tool.toLowerCase();
  if (name.includes("concealer") && name.includes("beauty blender")) {
    return {
      sources: [brushImages.calaConcealer, toolImages.beautyBlender],
      labels: ["Cala concealer brush", "Damp beauty blender"]
    };
  }
  if (step.toolPhoto) return { source: step.toolPhoto, fit: "contain" };
  if (step.toolIcon) return { icon: step.toolIcon };
  if (name.includes("m243") && name.includes("nose contour")) {
    return {
      sources: [brushImages.m243, brushImages.calaNoseContour],
      labels: ["Morphe M243 brush", "Small Cala nose contour brush"]
    };
  }
  if (name.includes("m105")) return { source: brushImages.m105, fit: "contain" };
  if (name.includes("m104")) return { source: brushImages.m104, fit: "contain" };
  if (name.includes("m243")) return { source: brushImages.m243, fit: "contain" };
  if (name.includes("nose contour")) return { source: brushImages.calaNoseContour, fit: "contain" };
  if (name.includes("bronzer")) return { source: brushImages.calaBronzer, fit: "contain" };
  if (name.includes("concealer")) return { source: brushImages.calaConcealer, fit: "contain" };
  if (name.includes("beauty blender") && name.includes("powder puff")) return { sources: [toolImages.beautyBlender, toolImages.powderPuff] };
  if (name.includes("powder puff")) return { source: toolImages.powderPuff, fit: "contain" };
  if (name.includes("beauty blender")) return { source: toolImages.beautyBlender, fit: "contain" };
  if (name.includes("fingertip") || name.includes("finger")) return { icon: "☝️" };
  if (name.includes("brow brush") || name.includes("brow spoolie")) return { source: productImages.browGel, fit: "contain" };
  if (name.includes("mascara wand")) return { source: productImages.mascara, fit: "contain" };
  if (name.includes("eyelash curler")) return { source: productImages.lashCurler, fit: "contain" };
  if (name.includes("cala")) return { source: paths.brushSet, focus: brushCrops.calaLarge };
  return { source: step.toolImage, focus: null };
}

function setFocusedVisual(img, display, label) {
  const box = img.parentElement;
  const card = box.parentElement;
  const existingSecondaryImage = box.querySelector(".secondary-tool-image");
  box.setAttribute("role", "img");
  box.setAttribute("aria-label", label);
  box.classList.toggle("is-icon", Boolean(display.icon));
  box.classList.toggle("is-dual", Boolean(display.sources));
  card.classList.toggle("has-dual-tool", Boolean(display.sources));
  box.dataset.icon = display.icon || "";
  if (!display.sources && existingSecondaryImage) existingSecondaryImage.remove();
  if (display.icon) {
    box.style.backgroundImage = "none";
    box.style.backgroundRepeat = "no-repeat";
    img.removeAttribute("src");
    img.alt = "";
    return;
  }
  if (display.sources) {
    let secondaryImage = existingSecondaryImage;
    if (!secondaryImage) {
      secondaryImage = document.createElement("img");
      secondaryImage.className = "secondary-tool-image";
      box.appendChild(secondaryImage);
    }
    img.src = display.sources[0];
    img.alt = display.labels?.[0] || "Damp beauty blender";
    secondaryImage.src = display.sources[1];
    secondaryImage.alt = display.labels?.[1] || "Powder puff";
    box.style.backgroundImage = "none";
    box.style.backgroundSize = "auto";
    box.style.backgroundPosition = "center";
    box.style.backgroundRepeat = "no-repeat";
    return;
  }
  img.src = display.source;
  img.alt = label;
  box.style.backgroundImage = `url("${display.source}")`;
  box.style.backgroundSize = display.focus ? `${display.focus.zoom * 100}% auto` : (display.fit || "cover");
  box.style.backgroundPosition = display.focus ? `${display.focus.x}% ${display.focus.y}%` : "center";
  box.style.backgroundRepeat = "no-repeat";
}

function faceGuideForStep(step) {
  if (step.faceGuide) return step.faceGuide;
  const description = `${step.category} ${step.title} ${step.product}`.toLowerCase();
  if (description.includes("powder blush") || description.includes("soft focus blurring blush")) return faceGuides.powderBlush;
  if (description.includes("setting spray") || description.includes("glazing milk") || description.includes("lotion") || description.includes("skin tint")) return faceGuides.wholeFace;
  if (description.includes("primer")) return faceGuides.primer;
  if (description.includes("setting powder") || description.includes("press in powder")) return faceGuides.settingPowder;
  if (description.includes("conceal")) return faceGuides.concealer;
  if (description.includes("contour")) return faceGuides.contour;
  if (description.includes("bronzer")) return faceGuides.bronzer;
  if (description.includes("blush")) return faceGuides.blush;
  if (description.includes("highlight") || description.includes("glow")) return faceGuides.highlighter;
  if (description.includes("brow")) return faceGuides.brows;
  if (description.includes("curler") || description.includes("curl lashes")) return faceGuides.lashCurler;
  if (description.includes("mascara") || description.includes("lashes")) return faceGuides.mascara;
  if (description.includes("lip")) return faceGuides.lips;
  return faceGuides.wholeFace;
}

function renderStep() {
  const tutorial = tutorials[activeTutorialKey];
  const steps = tutorial.steps;
  const step = steps[currentStep];
  $("stepCategory").textContent = step.category;
  $("stepTitle").textContent = step.title;
  $("stepInstruction").textContent = step.instruction;
  $("amountNote").textContent = step.amount;
  $("productName").textContent = step.product;
  setFocusedVisual($("productImage"), productDisplay(step), `Photo of ${step.product}`);
  $("toolName").textContent = step.tool;
  setFocusedVisual($("toolImage"), toolDisplay(step), `Picture of ${step.tool}`);
  const toolIsPartOfTheProduct = /eyelash curler|mascara wand|built-in brow (brush|spoolie)/i.test(step.tool);
  $("toolCard").hidden = toolIsPartOfTheProduct;
  $("detailGrid").classList.toggle("single-detail", toolIsPartOfTheProduct);
  $("blendTitle").textContent = step.blendTitle;
  $("blendInstruction").textContent = step.blend;
  $("faceGuideImage").src = faceGuideForStep(step);
  $("faceGuideImage").alt = `Placement guide for ${step.title.toLowerCase()}`;
  $("stepCounter").textContent = `Step ${currentStep + 1} of ${steps.length}`;
  $("progressFill").style.width = `${((currentStep + 1) / steps.length) * 100}%`;
  $("previousStep").disabled = currentStep === 0;
  $("previousStep").setAttribute("aria-label", "Previous step");
  $("previousStep").title = "Previous step";
  const nextLabel = currentStep === steps.length - 1 ? "See finished look" : "Next step";
  $("nextStep").setAttribute("aria-label", nextLabel);
  $("nextStep").title = nextLabel;
  $("tutorialName").textContent = tutorial.name;
  document.title = "Ready With Swati";
}

function startTutorial(key = activeTutorialKey) {
  activeTutorialKey = key;
  currentStep = 0;
  renderStep();
  showView("tutorial");
}

$("startTutorial").addEventListener("click", () => startTutorial("atHome"));
$("startEverydayTutorial").addEventListener("click", () => startTutorial("everyday"));
$("startWeddingTutorial").addEventListener("click", () => startTutorial("wedding"));
$("startDateNightGirlsNightTutorial").addEventListener("click", () => startTutorial("dateNightGirlsNight"));
$("restartTutorial").addEventListener("click", () => startTutorial(activeTutorialKey));
$("finishRestart").addEventListener("click", () => startTutorial(activeTutorialKey));
$("previousStep").addEventListener("click", () => {
  if (currentStep > 0) {
    currentStep -= 1;
    renderStep();
    $("stepTitle").focus?.();
  }
});
$("nextStep").addEventListener("click", () => {
  const tutorial = tutorials[activeTutorialKey];
  const steps = tutorial.steps;
  if (currentStep < steps.length - 1) {
    currentStep += 1;
    renderStep();
  } else {
    $("finishImage").src = tutorial.cover;
    $("finishImage").alt = `Finished ${tutorial.name} makeup look`;
    $("finishTitle").textContent = tutorial.finishTitle;
    $("finishDescription").textContent = tutorial.finishDescription;
    showView("finish");
    document.title = "Ready With Swati";
  }
});

function goHome() {
  showView("home");
  document.title = "Ready With Swati";
}

$("homeButton").addEventListener("click", goHome);
$("finishHome").addEventListener("click", goHome);

renderStep();
