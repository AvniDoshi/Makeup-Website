const paths = {
  products: "public/assets/source/products/IMG_0599.jpeg",
  productsBoxes: "public/assets/source/products/IMG_0600.jpeg",
  mascara: "public/assets/source/other-products/IMG_0597.jpeg",
  morpheBrushes: "public/assets/source/face-and-brushes/0EAC5D9D-1279-487E-B971-16D4B82BEE94.jpeg",
  brushSet: "public/assets/source/face-and-brushes/2436AF9A-14B1-4959-A1AC-18A4846C3299.jpeg",
  face: "public/assets/source/face-and-brushes/IMG_0592.jpeg"
};

const overlay = {
  fullFace: `<ellipse cx="2840" cy="2660" rx="1120" ry="1130" fill="#d9758f" fill-opacity=".24" stroke="#782f4a" stroke-width="34" stroke-dasharray="72 42"/>`,
  centerFace: `<path d="M2500 1710 C2790 1600 3120 1620 3320 1760 L3280 2990 C3060 3190 2670 3190 2450 2980 Z" fill="#d9758f" fill-opacity=".24" stroke="#782f4a" stroke-width="34" stroke-dasharray="70 42"/>`,
  underEyes: `<path d="M2050 2350 Q2340 2520 2590 2350 Q2300 2710 2050 2350Z M3140 2350 Q3440 2520 3690 2340 Q3430 2700 3140 2350Z" fill="#ef9bad" fill-opacity=".55" stroke="#782f4a" stroke-width="30"/>`,
  cheeks: `<ellipse cx="2180" cy="2780" rx="360" ry="205" transform="rotate(-13 2180 2780)" fill="#e67286" fill-opacity=".5" stroke="#782f4a" stroke-width="30"/><ellipse cx="3545" cy="2780" rx="360" ry="205" transform="rotate(13 3545 2780)" fill="#e67286" fill-opacity=".5" stroke="#782f4a" stroke-width="30"/><path d="M2040 2840 Q2260 2700 2490 2680 M3680 2840 Q3480 2700 3270 2680" fill="none" stroke="#fff" stroke-width="32" stroke-linecap="round"/>`,
  powder: `<path d="M2070 2460 Q2300 2670 2580 2440 M3170 2440 Q3430 2670 3700 2420 M2540 3070 Q2840 3220 3160 3070" fill="none" stroke="#782f4a" stroke-width="90" stroke-linecap="round" opacity=".72"/><circle cx="2840" cy="2820" r="145" fill="#ef9bad" fill-opacity=".45" stroke="#782f4a" stroke-width="28"/>`,
  brows: `<path d="M2030 2070 Q2310 1860 2630 2030 M3110 2030 Q3420 1840 3735 2050" fill="none" stroke="#782f4a" stroke-width="58" stroke-linecap="round"/><path d="M2060 2020 L2140 2100 M2200 1950 L2270 2060 M2350 1930 L2420 2050 M3150 2000 L3220 2090 M3300 1935 L3370 2060 M3460 1940 L3530 2070" stroke="#f7c0cc" stroke-width="23" stroke-linecap="round"/>`,
  lashes: `<path d="M2020 2240 Q2320 2050 2640 2220 M3090 2210 Q3420 2030 3740 2220" fill="none" stroke="#782f4a" stroke-width="42" stroke-linecap="round"/><path d="M2090 2180 l-45 -120 M2200 2135 l-25 -135 M2320 2115 l10 -140 M2450 2140 l40 -125 M3655 2160 l45 -120 M3540 2120 l25 -135 M3415 2100 l-5 -140 M3280 2130 l-35 -125" stroke="#782f4a" stroke-width="24" stroke-linecap="round"/>`,
  glow: `<path d="M1920 2640 Q2140 2440 2440 2510 M3310 2510 Q3590 2440 3790 2640" fill="none" stroke="#d99c43" stroke-width="78" stroke-linecap="round" opacity=".72"/><circle cx="2840" cy="2480" r="90" fill="#f1c77d" fill-opacity=".55" stroke="#a66b1f" stroke-width="25"/>`,
  lips: `<path d="M2520 3160 Q2830 2990 3170 3160 Q2870 3430 2520 3160Z" fill="#a84b64" fill-opacity=".62" stroke="#782f4a" stroke-width="32"/><path d="M2550 3160 Q2830 3240 3140 3160" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="24"/>`,
  nose: `<path d="M2725 2310 Q2675 2670 2670 2880 M2960 2310 Q3010 2670 3015 2880" fill="none" stroke="#8a593f" stroke-width="72" stroke-linecap="round" opacity=".72"/><path d="M2670 2880 Q2840 2980 3015 2880" fill="none" stroke="#8a593f" stroke-width="48" stroke-linecap="round" opacity=".7"/><path d="M2840 2370 L2840 2820" stroke="#f7d8c9" stroke-width="34" stroke-linecap="round" opacity=".9"/>`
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

function renderStep() {
  const tutorial = tutorials[activeTutorialKey];
  const steps = tutorial.steps;
  const step = steps[currentStep];
  $("stepCategory").textContent = step.category;
  $("stepTitle").textContent = step.title;
  $("stepInstruction").textContent = step.instruction;
  $("amountNote").textContent = step.amount;
  $("productName").textContent = step.product;
  $("productImage").src = step.productImage;
  $("productImage").alt = `Photo containing ${step.product}`;
  $("toolName").textContent = step.tool;
  $("toolImage").src = step.toolImage;
  $("toolImage").alt = `Photo showing ${step.tool}`;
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
