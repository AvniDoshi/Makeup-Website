const paths = {
  products: "public/assets/source/products/IMG_0599.jpeg",
  productsBoxes: "public/assets/source/products/IMG_0600.jpeg",
  mascara: "public/assets/source/other-products/IMG_0597.jpeg",
  morpheBrushes: "public/assets/source/face-and-brushes/0EAC5D9D-1279-487E-B971-16D4B82BEE94.jpeg",
  brushSet: "public/assets/source/face-and-brushes/2436AF9A-14B1-4959-A1AC-18A4846C3299.jpeg",
  face: "public/assets/source/face-and-brushes/IMG_0592.jpeg"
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
  foundation: { x: 50, y: 52, zoom: 2.5 },
  contour: { x: 75, y: 52, zoom: 2.6 },
  calaLarge: { x: 12, y: 45, zoom: 3.2 }
};

const overlay = {
  fullFace: `<ellipse cx="2840" cy="2080" rx="1120" ry="1280" fill="#d9758f" fill-opacity=".18" stroke="#782f4a" stroke-width="34" stroke-dasharray="72 42"/>`,
  centerFace: `<path d="M2500 1110 C2790 1000 3120 1020 3320 1160 L3280 2700 C3060 2830 2670 2830 2450 2690 Z" fill="#d9758f" fill-opacity=".22" stroke="#782f4a" stroke-width="34" stroke-dasharray="70 42"/>`,
  underEyes: `<path d="M2050 1780 Q2340 1950 2590 1780 Q2300 2090 2050 1780Z M3140 1780 Q3440 1950 3690 1770 Q3430 2080 3140 1780Z" fill="#ef9bad" fill-opacity=".48" stroke="#782f4a" stroke-width="30"/>`,
  cheeks: `<ellipse cx="2050" cy="2180" rx="360" ry="205" transform="rotate(-13 2050 2180)" fill="#e67286" fill-opacity=".46" stroke="#782f4a" stroke-width="30"/><ellipse cx="3675" cy="2180" rx="360" ry="205" transform="rotate(13 3675 2180)" fill="#e67286" fill-opacity=".46" stroke="#782f4a" stroke-width="30"/><path d="M1910 2240 Q2130 2100 2360 2080 M3810 2240 Q3610 2100 3400 2080" fill="none" stroke="#fff" stroke-width="32" stroke-linecap="round"/>`,
  powder: `<path d="M2070 1860 Q2300 2070 2580 1840 M3170 1840 Q3430 2070 3700 1820 M2540 2670 Q2840 2820 3160 2670" fill="none" stroke="#782f4a" stroke-width="90" stroke-linecap="round" opacity=".72"/><circle cx="2840" cy="2220" r="145" fill="#ef9bad" fill-opacity=".4" stroke="#782f4a" stroke-width="28"/>`,
  brows: `<path d="M2030 1470 Q2310 1260 2630 1430 M3110 1430 Q3420 1240 3735 1450" fill="none" stroke="#782f4a" stroke-width="58" stroke-linecap="round"/><path d="M2060 1420 L2140 1500 M2200 1350 L2270 1460 M2350 1330 L2420 1450 M3150 1400 L3220 1490 M3300 1335 L3370 1460 M3460 1340 L3530 1470" stroke="#f7c0cc" stroke-width="23" stroke-linecap="round"/>`,
  lashes: `<path d="M2020 1790 Q2320 1600 2640 1770 M3090 1760 Q3420 1580 3740 1770" fill="none" stroke="#782f4a" stroke-width="42" stroke-linecap="round"/><path d="M2090 1730 l-45 -120 M2200 1685 l-25 -135 M2320 1665 l10 -140 M2450 1690 l40 -125 M3655 1710 l45 -120 M3540 1670 l25 -135 M3415 1650 l-5 -140 M3280 1680 l-35 -125" stroke="#782f4a" stroke-width="24" stroke-linecap="round"/>`,
  glow: `<path d="M1920 2110 Q2140 1910 2440 1980 M3310 1980 Q3590 1910 3790 2110" fill="none" stroke="#d99c43" stroke-width="78" stroke-linecap="round" opacity=".72"/><circle cx="2840" cy="1880" r="90" fill="#f1c77d" fill-opacity=".55" stroke="#a66b1f" stroke-width="25"/>`,
  lips: `<path d="M2520 2560 Q2830 2390 3170 2560 Q2870 2830 2520 2560Z" fill="#a84b64" fill-opacity=".58" stroke="#782f4a" stroke-width="32"/><path d="M2550 2560 Q2830 2640 3140 2560" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="24"/>`,
  nose: `<path d="M2725 1710 Q2675 2070 2670 2280 M2960 1710 Q3010 2070 3015 2280" fill="none" stroke="#8a593f" stroke-width="72" stroke-linecap="round" opacity=".68"/><path d="M2670 2280 Q2840 2380 3015 2280" fill="none" stroke="#8a593f" stroke-width="48" stroke-linecap="round" opacity=".66"/><path d="M2840 1770 L2840 2220" stroke="#f7d8c9" stroke-width="34" stroke-linecap="round" opacity=".9"/>`,
  weddingGlow: `<path d="M2070 1510 Q2330 1370 2590 1480 M3130 1470 Q3410 1335 3690 1490" fill="none" stroke="#f2c56f" stroke-width="72" stroke-linecap="round" opacity=".8"/><path d="M1940 2010 Q2170 1830 2450 1910 M3290 1910 Q3570 1830 3780 2010" fill="none" stroke="#f2c56f" stroke-width="86" stroke-linecap="round" opacity=".8"/><path d="M2840 1680 L2840 2200" stroke="#f2c56f" stroke-width="58" stroke-linecap="round" opacity=".82"/><circle cx="2840" cy="2300" r="105" fill="#f2c56f" fill-opacity=".75" stroke="#a66b1f" stroke-width="24"/>`
};

const atHomeSteps = [
  {
    category: "Prep",
    title: "Wake up the skin",
    instruction: "Pour a small amount of Rhode Glazing Milk into your palm. Press it gently over your face, starting on the cheeks and working outward.",
    amount: "How much: one small splash for the whole face.",
    product: "Rhode Glazing Milk",
    productImage: paths.productsBoxes,
    tool: "Clean fingertips",
    toolImage: paths.products,
    blendTitle: "Yes — press with your hands",
    blend: "Pat until the skin feels comfortable, not wet. Wait about 30 seconds.",
    overlay: overlay.fullFace
  },
  {
    category: "Base",
    title: "Grip the makeup",
    instruction: "Smooth a very thin layer of e.l.f. Power Grip Primer over the center of the face and anywhere makeup usually fades. Keep it away from the eyes.",
    amount: "How much: one small pump. More will feel sticky.",
    product: "e.l.f. Power Grip Primer",
    productImage: paths.products,
    tool: "Clean fingertips",
    toolImage: paths.products,
    blendTitle: "Yes — smooth, then tap",
    blend: "Use fingertips only. Let it sit for 30 seconds before the next step.",
    overlay: overlay.centerFace
  },
  {
    category: "Conceal",
    title: "Brighten only where needed",
    instruction: "Place two or three tiny dots of Tower 28 concealer under each eye, concentrating near the inner corner. Add one dot over any spot you want to soften.",
    amount: "How much: a few dots — do not paint a full triangle.",
    product: "Tower 28 concealer",
    productImage: paths.products,
    tool: "Damp beauty blender",
    toolImage: paths.brushSet,
    blendTitle: "Yes — damp beauty blender",
    blend: "Bounce gently from the outer edge inward. Do not rub or drag the skin.",
    overlay: overlay.underEyes
  },
  {
    category: "Cheeks",
    title: "Add a warm flush",
    instruction: "Tap the Rhode cheek color in Tan Line onto the high, outer part of each cheek. Keep the color above the hollow of the cheek and away from the nose.",
    amount: "How much: one light tap per cheek; add another only if needed.",
    product: "Rhode cheek color — Tan Line",
    productImage: paths.productsBoxes,
    tool: "Morphe M105 blush brush",
    toolImage: paths.morpheBrushes,
    blendTitle: "Yes — blush brush",
    blend: "Tap upward toward the temple with the M105. Finish with two soft circles at the edges.",
    overlay: overlay.cheeks
  },
  {
    category: "Set",
    title: "Set the areas that crease",
    instruction: "Press Laura Mercier Translucent Loose Setting Powder beneath the eyes, around the nose, and lightly over the center of the chin. Leave the cheeks fresh.",
    amount: "How much: tap excess off first; the puff should look almost clean.",
    product: "Laura Mercier translucent setting powder",
    productImage: paths.productsBoxes,
    tool: "Powder puff",
    toolImage: paths.brushSet,
    blendTitle: "No extra blending",
    blend: "Press and lift with the puff. If it looks powdery, sweep once with the large Cala blending brush.",
    overlay: overlay.powder
  },
  {
    category: "Brows",
    title: "Lift and tidy the brows",
    instruction: "Use the e.l.f. brow product to brush hairs upward at the front, then outward through the tail. Keep the shape soft and natural.",
    amount: "How much: wipe excess from the wand before touching the brows.",
    product: "e.l.f. brow product",
    productImage: paths.products,
    tool: "Built-in brow brush",
    toolImage: paths.products,
    blendTitle: "No blending needed",
    blend: "Run the clean side of the brush through once if any area looks heavy.",
    overlay: overlay.brows
  },
  {
    category: "Eyes",
    title: "Define the lashes softly",
    instruction: "Place the Maybelline Sky High wand at the root of the upper lashes. Wiggle once, then pull upward. Use what is left on the wand for the outer lower lashes.",
    amount: "How much: one thin coat for this natural look.",
    product: "Maybelline Sky High mascara",
    productImage: paths.mascara,
    tool: "Mascara wand",
    toolImage: paths.mascara,
    blendTitle: "No blending needed",
    blend: "Comb through while still wet if lashes stick together. Let the first eye dry before looking down.",
    overlay: overlay.lashes
  },
  {
    category: "Lips",
    title: "Press on a soft rose lip",
    instruction: "Use the rose-toned lipstick from the black tube shown in the product photo. Tap it onto the center of the lips, then press the color outward with a fingertip for a softer edge.",
    amount: "How much: one light layer — keep the natural lip color showing through.",
    product: "Rose lipstick — black tube in the product photo",
    productImage: paths.products,
    tool: "Clean fingertip",
    toolImage: paths.products,
    blendTitle: "Yes — fingertip",
    blend: "Tap around the lip line until the edge looks soft. Blot once with a tissue if it feels heavy.",
    overlay: overlay.lips
  },
  {
    category: "Finish",
    title: "Add a quiet glow",
    instruction: "Tap a tiny amount of Dior Forever Glow Maximizer onto the tops of the cheekbones. Use the smallest leftover amount on the bridge of the nose.",
    amount: "How much: one tiny dot split between both cheeks.",
    product: "Dior Forever Glow Maximizer",
    productImage: paths.products,
    tool: "Ring finger",
    toolImage: paths.products,
    blendTitle: "Yes — fingertip",
    blend: "Tap until there are no edges. Do not swipe over the powder underneath.",
    overlay: overlay.glow
  }
];

const everydaySteps = [
  {
    category: "Skin tint",
    title: "Even the skin lightly",
    instruction: "Dot the skin tint across the forehead, cheeks, nose, and chin. Keep the layer sheer so natural skin still shows through.",
    amount: "How much: one small pump for the whole face.",
    product: "Skin tint — beige bottle in the product photo",
    productImage: paths.products,
    tool: "Morphe M104 foundation brush",
    toolImage: paths.morpheBrushes,
    blendTitle: "Yes — brush, then beauty blender",
    blend: "Spread outward with the M104, then bounce a damp beauty blender over any streaks. Do not add a second layer unless truly needed.",
    overlay: overlay.fullFace
  },
  {
    category: "Blush",
    title: "Tap on Rhode blush",
    instruction: "Place the Rhode blush in Tan Line on the high, outer half of each cheek. Keep it soft and lifted rather than bringing it close to the nose.",
    amount: "How much: one light tap per cheek.",
    product: "Rhode cheek color — Tan Line",
    productImage: paths.productsBoxes,
    tool: "Morphe M105 blush brush",
    toolImage: paths.morpheBrushes,
    blendTitle: "Yes — blush brush",
    blend: "Tap upward toward the temples with the M105. Use the clean edge of the brush to soften the outline.",
    overlay: overlay.cheeks
  },
  {
    category: "Contour",
    title: "Add a little nose contour",
    instruction: "Place two very thin contour lines down the sides of the nose, beginning below the inner brows. Add the smallest curved line beneath the tip.",
    amount: "How much: barely touch the product before applying — this should look like a soft shadow.",
    product: "Contour product — brown stick in the product photo",
    productImage: paths.products,
    tool: "Morphe M243 contour brush",
    toolImage: paths.morpheBrushes,
    blendTitle: "Yes — small contour brush",
    blend: "Use the M243 to blend each line downward and inward. Finish by tapping once with the beauty blender so no hard line remains.",
    overlay: overlay.nose
  },
  {
    category: "Lips",
    title: "Finish with a light lip",
    instruction: "Tap the rose-toned lipstick from the black tube onto the center of the lips. Press the color outward with a fingertip for a light, blurred finish.",
    amount: "How much: one sheer layer.",
    product: "Rose lipstick — black tube in the product photo",
    productImage: paths.products,
    tool: "Clean fingertip",
    toolImage: paths.products,
    blendTitle: "Yes — fingertip",
    blend: "Tap around the lip line until the edge is soft, then blot once with a tissue.",
    overlay: overlay.lips
  }
];

const weddingSteps = [
  {
    category: "Prep",
    title: "Press in the glazing milk",
    instruction: "Press Rhode Glazing Milk over the whole face with clean hands. Concentrate on the cheeks and forehead so the skin looks comfortable and hydrated.",
    amount: "How much: one small splash for the whole face.",
    product: "Rhode Glazing Milk",
    productImage: paths.productsBoxes,
    tool: "Clean fingertips",
    toolImage: paths.products,
    blendTitle: "Yes — press with your hands",
    blend: "Pat until the surface no longer feels wet, then wait about 30 seconds.",
    overlay: overlay.fullFace
  },
  {
    category: "Prime",
    title: "Help the full look last",
    instruction: "Smooth a thin layer of e.l.f. Power Grip Primer over the center of the face, beside the nose, and across the chin. Avoid the eyelids.",
    amount: "How much: one small pump.",
    product: "e.l.f. Power Grip Primer",
    productImage: paths.products,
    tool: "Clean fingertips",
    toolImage: paths.products,
    blendTitle: "Yes — smooth, then tap",
    blend: "Tap the final layer into place and let it sit for 30 seconds.",
    overlay: overlay.centerFace
  },
  {
    category: "Base",
    title: "Build an even skin tint",
    instruction: "Dot the skin tint across the face. Spread it from the center outward, keeping the layer thinner around the hairline and jaw.",
    amount: "How much: one pump first; add only half a pump if more coverage is needed.",
    product: "Skin tint — beige bottle in the product photo",
    productImage: paths.products,
    tool: "Morphe M104 foundation brush",
    toolImage: paths.morpheBrushes,
    blendTitle: "Yes — damp beauty blender",
    blend: "Blend with the M104, then bounce a damp beauty blender over the whole face to remove streaks.",
    overlay: overlay.fullFace
  },
  {
    category: "Conceal",
    title: "Brighten and perfect",
    instruction: "Add Tower 28 concealer beneath the eyes and on any spot that still shows through the tint. Keep the dots small.",
    amount: "How much: two or three dots under each eye, plus only what is needed elsewhere.",
    product: "Tower 28 concealer",
    productImage: paths.products,
    tool: "Damp beauty blender",
    toolImage: paths.brushSet,
    blendTitle: "Yes — beauty blender",
    blend: "Bounce from the outer edge inward. Let stubborn spots sit for ten seconds before blending.",
    overlay: overlay.underEyes
  },
  {
    category: "Contour",
    title: "Shape the nose softly",
    instruction: "Draw two very thin contour lines down the sides of the nose and a tiny curve beneath the tip. Keep both lines close to the center.",
    amount: "How much: the lightest touch of the brown contour stick.",
    product: "Contour product — brown stick in the product photo",
    productImage: paths.products,
    tool: "Morphe M243 contour brush",
    toolImage: paths.morpheBrushes,
    blendTitle: "Yes — contour brush, then blender",
    blend: "Blend inward with the M243, then tap once over each side with the beauty blender.",
    overlay: overlay.nose
  },
  {
    category: "Cheeks",
    title: "Add the Rhode blush",
    instruction: "Place Rhode Tan Line on the upper outer cheeks, then bring the smallest leftover amount toward the apples for a warm wedding flush.",
    amount: "How much: one tap per cheek, then build slowly.",
    product: "Rhode cheek color — Tan Line",
    productImage: paths.productsBoxes,
    tool: "Morphe M105 blush brush",
    toolImage: paths.morpheBrushes,
    blendTitle: "Yes — blush brush",
    blend: "Tap upward toward the temples. Use a clean edge of the brush to soften the border.",
    overlay: overlay.cheeks
  },
  {
    category: "Set",
    title: "Lock in the base",
    instruction: "Press Laura Mercier Translucent Loose Setting Powder beneath the eyes, around the nose, across the forehead, and lightly on the chin.",
    amount: "How much: a thin veil; tap the excess from the puff first.",
    product: "Laura Mercier translucent setting powder",
    productImage: paths.productsBoxes,
    tool: "Powder puff",
    toolImage: paths.brushSet,
    blendTitle: "Finish with the large Cala brush",
    blend: "Press with the puff, wait ten seconds, then sweep away excess with the large blending brush.",
    overlay: overlay.powder
  },
  {
    category: "Brows",
    title: "Lift and define the brows",
    instruction: "Brush the e.l.f. brow product upward at the front and outward through each tail. Keep the inner corners lighter than the ends.",
    amount: "How much: wipe the wand before applying.",
    product: "e.l.f. brow product",
    productImage: paths.products,
    tool: "Built-in brow brush",
    toolImage: paths.products,
    blendTitle: "No extra blending",
    blend: "Comb through once with the clean side if any area looks too dark.",
    overlay: overlay.brows
  },
  {
    category: "Eyes",
    title: "Open the eyes with mascara",
    instruction: "Apply Maybelline Sky High mascara from the roots of the upper lashes to the tips. Use the leftover product on the outer lower lashes.",
    amount: "How much: one full coat; add a second only to the outer upper lashes.",
    product: "Maybelline Sky High mascara",
    productImage: paths.mascara,
    tool: "Mascara wand",
    toolImage: paths.mascara,
    blendTitle: "No blending needed",
    blend: "Separate any clumps while the mascara is still wet.",
    overlay: overlay.lashes
  },
  {
    category: "Lips",
    title: "Add the rose lip",
    instruction: "Apply the rose-toned lipstick from the black tube across the lips. Press the color in with a fingertip so it looks polished but not heavy.",
    amount: "How much: one even layer, blotted once.",
    product: "Rose lipstick — black tube in the product photo",
    productImage: paths.products,
    tool: "Clean fingertip",
    toolImage: paths.products,
    blendTitle: "Yes — fingertip",
    blend: "Tap around the edges, blot once, and add a final touch only to the center.",
    overlay: overlay.lips
  },
  {
    category: "Highlight",
    title: "Place the Dior glow precisely",
    instruction: "Using a fingertip, tap Dior Forever Glow Maximizer directly under each brow, along the high points of both cheeks, down the bridge of the nose, and onto the tip of the nose.",
    amount: "How much: one tiny dot shared between both brows and cheeks, plus the smallest touch for the nose.",
    product: "Dior Forever Glow Maximizer",
    productImage: paths.products,
    tool: "Ring finger",
    toolImage: paths.products,
    blendTitle: "Yes — fingertip only",
    blend: "Tap each area until the edges disappear. Do not swipe, and do not bring the cheek highlight close to the center of the face.",
    overlay: overlay.weddingGlow
  }
];

const tutorials = {
  atHome: {
    name: "At-Home Get-Together",
    steps: atHomeSteps,
    cover: "public/assets/covers/at-home-get-together.png",
    finishTitle: "Fresh, warm, and ready for company.",
    finishDescription: "The finished look keeps the skin natural, adds soft color to the cheeks, and gently defines the eyes."
  },
  everyday: {
    name: "Everyday Wear",
    steps: everydaySteps,
    cover: "public/assets/covers/everyday-wear.png",
    finishTitle: "Easy, polished, and still completely natural.",
    finishDescription: "A sheer skin tint, soft Rhode blush, subtle nose contour, and a light rose lip — nothing extra."
  },
  wedding: {
    name: "Indian Wedding",
    steps: weddingSteps,
    cover: "public/assets/covers/indian-wedding.jpg",
    finishTitle: "Polished, luminous, and wedding ready.",
    finishDescription: "The complete routine gives the base staying power, softly defines the features, and places the Dior glow exactly on the brows, cheeks, and nose."
  }
};

const $ = (id) => document.getElementById(id);
let currentStep = 0;
let activeTutorialKey = "atHome";

function showView(view) {
  $("homeView").hidden = view !== "home";
  $("tutorialView").hidden = view !== "tutorial";
  $("finishView").hidden = view !== "finish";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function productDisplay(step) {
  const name = step.product.toLowerCase();
  if (name.includes("glazing milk")) return { source: paths.products, focus: productCrops.glazingMilk };
  if (name.includes("power grip")) return { source: paths.products, focus: productCrops.primer };
  if (name.includes("tower 28")) return { source: paths.products, focus: productCrops.concealer };
  if (name.includes("rhode cheek")) return { source: paths.products, focus: productCrops.blush };
  if (name.includes("laura mercier")) return { source: paths.productsBoxes, focus: productCrops.powder };
  if (name.includes("brow")) return { source: paths.products, focus: productCrops.brow };
  if (name.includes("mascara")) return { source: paths.mascara, focus: productCrops.mascara };
  if (name.includes("dior")) return { source: paths.products, focus: productCrops.highlighter };
  if (name.includes("skin tint")) return { source: paths.products, focus: productCrops.skinTint };
  if (name.includes("contour")) return { source: paths.products, focus: productCrops.contour };
  if (name.includes("lipstick")) return { source: paths.products, focus: productCrops.lip };
  return { source: step.productImage, focus: null };
}

function toolDisplay(step) {
  const name = step.tool.toLowerCase();
  if (name.includes("m105")) return { source: paths.morpheBrushes, focus: brushCrops.blush };
  if (name.includes("m104")) return { source: paths.morpheBrushes, focus: brushCrops.foundation };
  if (name.includes("m243")) return { source: paths.morpheBrushes, focus: brushCrops.contour };
  if (name.includes("powder puff")) return { icon: "◯" };
  if (name.includes("beauty blender")) return { icon: "💧" };
  if (name.includes("fingertip") || name.includes("finger")) return { icon: "☝️" };
  if (name.includes("brow brush")) return { source: paths.products, focus: productCrops.brow };
  if (name.includes("mascara wand")) return { source: paths.mascara, focus: productCrops.mascara };
  if (name.includes("cala")) return { source: paths.brushSet, focus: brushCrops.calaLarge };
  return { source: step.toolImage, focus: null };
}

function setFocusedVisual(img, display, label) {
  const box = img.parentElement;
  box.setAttribute("role", "img");
  box.setAttribute("aria-label", label);
  box.classList.toggle("is-icon", Boolean(display.icon));
  box.dataset.icon = display.icon || "";
  if (display.icon) {
    box.style.backgroundImage = "none";
    img.removeAttribute("src");
    img.alt = "";
    return;
  }
  img.src = display.source;
  img.alt = label;
  box.style.backgroundImage = `url("${display.source}")`;
  box.style.backgroundSize = display.focus ? `${display.focus.zoom * 100}% auto` : "cover";
  box.style.backgroundPosition = display.focus ? `${display.focus.x}% ${display.focus.y}%` : "center";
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
  $("blendTitle").textContent = step.blendTitle;
  $("blendInstruction").textContent = step.blend;
  $("faceOverlay").innerHTML = step.overlay;
  $("stepCounter").textContent = `Step ${currentStep + 1} of ${steps.length}`;
  $("progressFill").style.width = `${((currentStep + 1) / steps.length) * 100}%`;
  $("previousStep").disabled = currentStep === 0;
  $("nextStep").textContent = currentStep === steps.length - 1 ? "See finished look" : "Next step";
  $("tutorialName").textContent = tutorial.name;
  document.title = `${step.title} · Mom's Makeup Guide`;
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
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    $("finishImage").src = tutorial.cover;
    $("finishImage").alt = `Finished ${tutorial.name} makeup look`;
    $("finishTitle").textContent = tutorial.finishTitle;
    $("finishDescription").textContent = tutorial.finishDescription;
    showView("finish");
    document.title = "Finished look · Mom's Makeup Guide";
  }
});

function goHome() {
  showView("home");
  document.title = "Mom's Makeup Guide";
}

$("homeButton").addEventListener("click", goHome);
$("backToLooks").addEventListener("click", goHome);
$("finishHome").addEventListener("click", goHome);

renderStep();
