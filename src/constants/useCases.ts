export type UseCase = {
  id: string;
  title: string;
  description: string;
  image: string; // placeholder
  mode: "enhance" | "edit";
  prompt: string;
  promptTemplate: string; // used when user clicks "Use this"
  category: "background" | "showcase" | "branding" | "creative";
  promptSettings?: {
    qualityTags?: string[];
    background?: "original" | "color" | "ai";
    position?: "original" | "ai";
  };
};

export const USE_CASES: UseCase[] = [
  // === Background & Enhancement (10) ===
  {
    id: "white-studio-bg",
    title: "White Studio Background",
    description:
      "Clean white backdrop with soft shadows—perfect for catalog shots.",
    image: "product-on-white-studio-bg.png",
    mode: "enhance",
    prompt: "White studio background with soft shadows",
    promptTemplate: "White studio background with soft shadows",
    category: "background",
    promptSettings: {
      qualityTags: ["clarity", "lighting"],
      background: "ai",
      position: "original",
    },
  },
  // Input: a vase or decor item on wooden table
  {
    id: "wooden-table",
    title: "Wooden Table Setup",
    description:
      "Add warmth by placing your product on a rustic wooden surface.",
    image: "product-on-wooden-table.png",
    mode: "enhance",
    prompt: "Product on a wooden table with daylight from the side",
    promptTemplate: "Product on a wooden table with daylight from the side",
    category: "background",
    promptSettings: {
      qualityTags: ["lighting"],
      background: "ai",
      position: "original",
    },
  },
  // Input: small accessory near a window (e.g., perfume bottle)
  {
    id: "window-light",
    title: "Bright Window Light",
    description: "Natural light streaming through a window for an airy feel.",
    image: "product-by-window-light.png",
    mode: "enhance",
    prompt: "On a table near a bright window with natural light",
    promptTemplate: "On a table near a bright window with natural light",
    category: "background",
    promptSettings: {
      qualityTags: ["sharpness", "lighting"],
      background: "ai",
      position: "original",
    },
  },
  // Input: jewelry or small product laid on linen fabric
  {
    id: "flat-lay-beige",
    title: "Flat Lay on Linen",
    description:
      "Top-down view on a soft linen surface for an elegant flat lay.",
    image: "flatlay-on-linen.png",
    mode: "enhance",
    prompt: "Flat lay on a beige linen fabric with soft light",
    promptTemplate: "Flat lay on a beige linen fabric with soft light",
    category: "background",
    promptSettings: {
      qualityTags: ["lighting"],
      background: "ai",
      position: "original",
    },
  },
  // Input: cosmetic bottle on marble counter
  {
    id: "marble-surface",
    title: "Marble Surface Elegance",
    description: "Place the product on white marble for a luxurious look.",
    image: "product-on-marble.png",
    mode: "enhance",
    prompt: "Elegant marble surface with subtle lighting",
    promptTemplate: "Elegant marble surface with subtle lighting",
    category: "background",
    promptSettings: {
      qualityTags: ["clarity"],
      background: "ai",
      position: "original",
    },
  },
  // Input: electronics on white floor (e.g., speaker)
  {
    id: "high-contrast",
    title: "High-Contrast Studio Light",
    description: "Dramatic shadows and spot lighting for a bold statement.",
    image: "product-high-contrast-studio.png",
    mode: "enhance",
    prompt: "On a white floor with hard shadows and spot lighting",
    promptTemplate: "On a white floor with hard shadows and spot lighting",
    category: "background",
    promptSettings: {
      qualityTags: ["sharpness"],
      background: "ai",
      position: "original",
    },
  },
  // Input: colorful gadget on gradient backdrop
  {
    id: "pastel-gradient",
    title: "Pastel Gradient Backdrop",
    description: "Soft gradient colors for a modern, colorful vibe.",
    image: "product-on-pastel-gradient.png",
    mode: "enhance",
    prompt: "Product on a pastel gradient background with soft shadows",
    promptTemplate: "Product on a pastel gradient background with soft shadows",
    category: "background",
    promptSettings: {
      qualityTags: ["lighting"],
      background: "ai",
      position: "original",
    },
  },
  // Input: watch or jewelry on dark background
  {
    id: "dark-moody",
    title: "Dark Moody Lighting",
    description: "Deep tones and moody ambiance for a luxe appearance.",
    image: "product-dark-moody.png",
    mode: "enhance",
    prompt: "Dark background with moody lighting and reflections",
    promptTemplate: "Dark background with moody lighting and reflections",
    category: "background",
    promptSettings: {
      qualityTags: ["contrast", "lighting"],
      background: "ai",
      position: "original",
    },
  },
  // Input: tech product with neon accent (e.g., headphones)
  {
    id: "neon-glow",
    title: "Neon Glow Accent",
    description: "Edgy neon accent lighting for a futuristic feel.",
    image: "product-neon-glow.png",
    mode: "enhance",
    prompt: "Product illuminated by neon backlight glow",
    promptTemplate: "Product illuminated by neon backlight glow",
    category: "background",
    promptSettings: {
      qualityTags: ["vibrant"],
      background: "ai",
      position: "original",
    },
  },
  // Input: black jewelry on black background
  {
    id: "black-on-black",
    title: "Black-on-Black Luxury",
    description:
      "A sleek black product on a matte black background for ultimate elegance.",
    image: "product-black-on-black.png",
    mode: "enhance",
    prompt: "Black product on matte black background with subtle shadow",
    promptTemplate:
      "Black product on matte black background with subtle shadow",
    category: "background",
    promptSettings: {
      qualityTags: ["contrast"],
      background: "ai",
      position: "original",
    },
  },

  // === Product Showcase (10) ===
  // Input: t-shirt on model
  {
    id: "model-studio-pose",
    title: "Studio Model Pose",
    description: "Show your apparel on a model in a clean studio environment.",
    image: "model-in-studio.png",
    mode: "enhance",
    prompt:
      "On a standing model wearing the product, studio lighting, white background",
    promptTemplate:
      "On a standing model wearing [PRODUCT], studio lighting, white background",
    category: "showcase",
    promptSettings: {
      qualityTags: ["clarity"],
      background: "ai",
      position: "ai",
    },
  },
  // Input: jacket on urban street
  {
    id: "outdoor-model-casual",
    title: "Outdoor Model Casual",
    description:
      "Lifestyle shot of a model wearing the product outdoors in natural light.",
    image: "model-outdoor-casual.png",
    mode: "enhance",
    prompt:
      "Product worn casually by a model outdoors, natural light, soft focus",
    promptTemplate:
      "Product worn casually by a model outdoors, natural light, soft focus",
    category: "showcase",
    promptSettings: {
      qualityTags: ["lighting"],
      background: "ai",
      position: "ai",
    },
  },
  // Input: athletic wear on running model
  {
    id: "activewear-model-motion",
    title: "Activewear in Motion",
    description:
      "Sporty shot of a model running in a park wearing the product.",
    image: "model-running-active.png",
    mode: "enhance",
    prompt: "Athletic model running in a park wearing the product",
    promptTemplate: "Athletic model running in a park wearing the product",
    category: "showcase",
    promptSettings: {
      qualityTags: ["clarity", "lighting"],
      background: "ai",
      position: "ai",
    },
  },
  // Input: sweater in a living room
  {
    id: "indoor-model-lifestyle",
    title: "Model in Living Room",
    description:
      "Cozy lifestyle image of a model wearing the product in a living room.",
    image: "model-living-room.png",
    mode: "enhance",
    prompt:
      "Model sitting in a modern living room wearing this sweater and her reading a book",
    promptTemplate:
      "Model sitting in a modern living room wearing this [Product] and her reading a book",
    category: "showcase",
    promptSettings: {
      qualityTags: ["sharpness"],
      background: "ai",
      position: "ai",
    },
  },
  // Input: wireless mouse on desk
  {
    id: "at-work-desk-setup",
    title: "Product in Desk Setup",
    description:
      "Place the product in a modern desk workspace for productivity or tech appeal.",
    image: "product-in-work-desk.png",
    mode: "enhance",
    prompt: "Product placed on a neat desk setup next to a laptop and notebook",
    promptTemplate:
      "Product placed on a neat desk setup next to a laptop and notebook, clearly showing its size in a real work setting",
    category: "showcase",
    promptSettings: {
      qualityTags: ["sharpness"],
      background: "ai",
      position: "ai",
    },
  },
  // Input: watch on hand close-up
  {
    id: "accessory-on-hand",
    title: "Accessory in Hand",
    description:
      "Showcase your product as an accessory worn or held naturally.",
    image: "product-in-hand.png",
    mode: "enhance",
    prompt:
      "Close-up of a hand holding watch, clearly showing its size, against a neutral natural backdrop",
    promptTemplate:
      "Close-up of a hand holding [PRODUCT], clearly showing its size, against a neutral natural backdrop",
    category: "showcase",
    promptSettings: {
      qualityTags: ["clarity"],
      background: "ai",
      position: "ai",
    },
  },
  // Input: toy in use by child
  {
    id: "kid-using-toy",
    title: "Toy in Use by Child",
    description:
      "Show a child actively playing with the toy in a safe indoor setting.",
    image: "toy-used-by-kid.png",
    mode: "enhance",
    prompt:
      "Child playing with toy on the floor with soft lighting, clearly showing its size size in the child’s hands or beside them",
    promptTemplate:
      "Child playing with [PRODUCT] on the floor with soft lighting, clearly showing its size [SIZE IDEA]",
    category: "showcase",
    promptSettings: {
      qualityTags: ["clarity"],
      background: "ai",
      position: "ai",
    },
  },
  // Input: skincare bottles grouped
  {
    id: "group-product-shot",
    title: "Group Product Shot",
    description: "Display multiple products together in a styled arrangement.",
    image: "group-product-arrangement.png",
    mode: "enhance",
    prompt: "Group of products arranged neatly on a table with soft light",
    promptTemplate:
      "Group of products arranged neatly on a table with soft light",
    category: "showcase",
    promptSettings: {
      qualityTags: ["lighting"],
      background: "ai",
      position: "ai",
    },
  },
  // Input: unboxing scenario
  {
    id: "unboxing-scene",
    title: "Unboxing Scene",
    description:
      "Hands unboxing the product with packaging for an authentic feel.",
    image: "unboxing-scene.png",
    mode: "enhance",
    prompt: "Hands unboxing the product on a table with packaging visible",
    promptTemplate:
      "Hands unboxing [PRODUCT] on a table with packaging visible",
    category: "showcase",
    promptSettings: {
      qualityTags: ["clarity"],
      background: "ai",
      position: "ai",
    },
  },
  // Input: product in packaging box
  {
    id: "closeup-texture",
    title: "Close-Up Texture Shot",
    description: "Highlight product material or surface texture in detail.",
    image: "product-closeup-texture.png",
    mode: "enhance",
    prompt: "Close-up shot showing product texture with soft lighting",
    promptTemplate:
      "Close-up shot showing [PRODUCT] texture with soft lighting",
    category: "showcase",
    promptSettings: {
      qualityTags: ["clarity", "lighting"],
      background: "ai",
      position: "ai",
    },
  },
  // Input: perfume bottle on pedestal
  {
    id: "pedestal-display",
    title: "Pedestal Display",
    description: "Give your product a museum-style presentation on a pedestal.",
    image: "product-on-pedestal.png",
    mode: "enhance",
    prompt: "Product on a small pedestal with gallery-style lighting",
    promptTemplate: "Product on a small pedestal with gallery-style lighting",
    category: "showcase",
    promptSettings: {
      qualityTags: ["clarity"],
      background: "ai",
      position: "ai",
    },
  },
  // Input: mugs or ceramics on shelf
  {
    id: "shelf-display",
    title: "Product on Shelf",
    description: "Line products up neatly on a shelf for a boutique feel.",
    image: "products-on-shelf.png",
    mode: "enhance",
    prompt: "Multiple products lined up on a wooden shelf with soft light",
    promptTemplate:
      "Multiple products lined up on a wooden shelf with soft light",
    category: "showcase",
    promptSettings: {
      qualityTags: ["lighting"],
      background: "ai",
      position: "original",
    },
  },

  // === Branding & Cleanup (10) ===
  // Input: phone with cluttered background
  {
    id: "remove-clutter",
    title: "Remove Background Clutter",
    description: "Clear away any distracting objects for a cleaner shot.",
    image: "cleanup-remove-clutter.png",
    mode: "edit",
    prompt: "Remove distracting objects from the background",
    promptTemplate: "Remove distracting objects from the background",
    category: "branding",
  },
  // Input: bottle with faded logo
  {
    id: "sharpen-logo",
    title: "Sharpen Logo Area",
    description: "Enhance the clarity and contrast of your brand logo.",
    image: "cleanup-sharpen-logo.png",
    mode: "edit",
    prompt: "Sharpen the logo area and increase contrast",
    promptTemplate: "Sharpen the logo area and increase contrast",
    category: "branding",
  },
  // Input: glass product with glare
  {
    id: "remove-glare",
    title: "Remove Glare",
    description: "Eliminate unwanted glare on product surfaces.",
    image: "cleanup-remove-glare.png",
    mode: "edit",
    prompt: "Remove glare on the product surface",
    promptTemplate: "Remove glare on the product surface",
    category: "branding",
  },
  // Input: image with watermark overlay
  {
    id: "remove-watermark",
    title: "Remove Watermark",
    description: "Cleanly remove any existing watermark from your image.",
    image: "cleanup-remove-watermark.png",
    mode: "edit",
    prompt: "Remove watermark from the image",
    promptTemplate: "Remove watermark from the image",
    category: "branding",
  },
  // Input: label on jar
  {
    id: "edit-label-text",
    title: "Edit Label Text",
    description: "Update or replace text on your product labels.",
    image: "cleanup-edit-label.png",
    mode: "edit",
    prompt: "Change label text to 'New Collection'",
    promptTemplate: "Change label text to '[YOUR TEXT HERE]'",
    category: "branding",
  },
  // Input: logo on packaging
  {
    id: "recolor-logo",
    title: "Recolor Logo",
    description: "Adjust your logo color to match brand guidelines.",
    image: "cleanup-recolor-logo.png",
    mode: "edit",
    prompt: "Recolor the logo to brand’s signature blue",
    promptTemplate: "Recolor the logo to [YOUR BRAND COLOR]",
    category: "branding",
  },
  // Input: centered product
  {
    id: "center-crop",
    title: "Center & Crop",
    description: "Re-center your product and adjust the crop precisely.",
    image: "cleanup-center-crop.png",
    mode: "edit",
    prompt: "Center the product and crop for balanced framing",
    promptTemplate: "Center the product and crop for balanced framing",
    category: "branding",
  },
  // Input: product with price tag sticker
  {
    id: "remove-sticker",
    title: "Remove Sticker",
    description: "Clean off any sticker or label from the surface.",
    image: "cleanup-remove-sticker.png",
    mode: "edit",
    prompt: "Remove the sticker from the product surface",
    promptTemplate: "Remove the sticker from the product surface",
    category: "branding",
  },
  // Input: photo with yellow tint
  {
    id: "fix-color-cast",
    title: "Fix Color Cast",
    description: "Neutralize any unwanted color tints in your image.",
    image: "cleanup-fix-color-cast.png",
    mode: "edit",
    prompt: "Neutralize color cast for accurate product colors",
    promptTemplate: "Neutralize color cast for accurate product colors",
    category: "branding",
  },
  // Input: reflective object
  {
    id: "remove-reflection",
    title: "Remove Reflection",
    description: "Eliminate surface reflections for a cleaner look.",
    image: "cleanup-remove-reflection.png",
    mode: "edit",
    prompt: "Remove reflection on the product surface",
    promptTemplate: "Remove reflection on the product surface",
    category: "branding",
  },

  // === Creative & Campaign (10) ===
  // Input: generic product for holiday theme
  {
    id: "holiday-theme",
    title: "Holiday Theme",
    description: "Seasonal holiday setting with festive decorations.",
    image: "creative-holiday.png",
    mode: "edit",
    prompt: "Add holiday decor and warm lights around the product",
    promptTemplate: "Add holiday decor and warm lights around the product",
    category: "creative",
  },
  // Input: gift item in box
  {
    id: "gift-box-presentation",
    title: "Gift Box Presentation",
    description: "Make it feel special by displaying inside a gift box.",
    image: "creative-gift-box.png",
    mode: "enhance",
    prompt: "Inside an open gift box with ribbon and soft spotlight",
    promptTemplate: "Inside an open gift box with ribbon and soft spotlight",
    category: "creative",
    promptSettings: {
      qualityTags: ["lighting"],
      background: "ai",
      position: "original",
    },
  },
  // Input: product for pop art
  {
    id: "pop-art-style",
    title: "Pop-Art Style",
    description: "Transform your product into a bold pop-art illustration.",
    image: "creative-pop-art.png",
    mode: "edit",
    prompt: "Convert the product image into a colorful pop-art illustration",
    promptTemplate:
      "Convert the product image into a colorful pop-art illustration",
    category: "creative",
  },
  // Input: product to watercolor
  {
    id: "watercolor-effect",
    title: "Watercolor Effect",
    description: "Give your product a dreamy watercolor painting look.",
    image: "creative-watercolor.png",
    mode: "edit",
    prompt: "Apply a soft watercolor painting style to the product",
    promptTemplate: "Apply a soft watercolor painting style to the product",
    category: "creative",
  },
  // Input: jewelry for bokeh
  {
    id: "bokeh-background",
    title: "Bokeh Lights",
    description: "Add a soft bokeh light effect in the background.",
    image: "creative-bokeh.png",
    mode: "edit",
    prompt: "Create a background with soft bokeh light circles",
    promptTemplate: "Create a background with soft bokeh light circles",
    category: "creative",
  },
  // Input: tech gadget for neon outline
  {
    id: "neon-outline",
    title: "Neon Outline",
    description: "Highlight the product with a neon light outline.",
    image: "creative-neon.png",
    mode: "edit",
    prompt: "Add a neon light outline around the product",
    promptTemplate: "Add a neon light outline around the product",
    category: "creative",
  },
  // Input: vintage product for film look
  {
    id: "vintage-film",
    title: "Vintage Film Look",
    description: "Give your image an old-school film grain effect.",
    image: "creative-vintage-film.png",
    mode: "edit",
    prompt: "Add vintage film grain and sepia tone to the image",
    promptTemplate: "Add vintage film grain and sepia tone to the image",
    category: "creative",
  },
  // Input: plain product for comic style
  {
    id: "comic-book",
    title: "Comic-Book Style",
    description: "Stylize your product as a comic-book panel.",
    image: "creative-comic-book.png",
    mode: "edit",
    prompt: "Convert the image into a comic-book style with halftone dots",
    promptTemplate:
      "Convert the image into a comic-book style with halftone dots",
    category: "creative",
  },
  // Input: item for fantasy backdrop
  {
    id: "fantasy-landscape",
    title: "Fantasy Landscape",
    description: "Place your product in a misty fantasy forest scene.",
    image: "creative-fantasy-forest.png",
    mode: "edit",
    prompt: "Place the product in a misty fantasy forest backdrop",
    promptTemplate: "Place the product in a misty fantasy forest backdrop",
    category: "creative",
  },
  // Input: tech product for isometric scene
  {
    id: "minimal-isometric",
    title: "Minimal Isometric Display",
    description: "Show the product in a simple isometric 3D scene.",
    image: "creative-isometric.png",
    mode: "enhance",
    prompt: "Product in a minimal isometric 3D scene with soft lighting",
    promptTemplate:
      "Product in a minimal isometric 3D scene with soft lighting",
    category: "creative",
    promptSettings: {
      qualityTags: ["clarity"],
      background: "ai",
      position: "ai",
    },
  },
];

export const getFeaturedUseCases = (): UseCase[] => {
  return USE_CASES; // Return all use cases since we now have a curated list
};

export const getUseCasesByMode = (mode: "enhance" | "edit"): UseCase[] => {
  return USE_CASES.filter((useCase) => useCase.mode === mode);
};

export const getUseCasesByCategory = (
  category: UseCase["category"]
): UseCase[] => {
  return USE_CASES.filter((useCase) => useCase.category === category);
};

export const getUseCaseById = (id: string): UseCase | undefined => {
  return USE_CASES.find((useCase) => useCase.id === id);
};

export const getAllCategories = (): UseCase["category"][] => {
  return ["background", "showcase", "branding", "creative"];
};

export const getUseCasesByModeAndCategory = (
  mode: "enhance" | "edit",
  category: UseCase["category"]
): UseCase[] => {
  return USE_CASES.filter(
    (useCase) => useCase.mode === mode && useCase.category === category
  );
};

export const getCategoryInfo = () => {
  return {
    background: {
      title: "Background & Enhancement",
      description: "Transform your product's backdrop and lighting",
      icon: "Image" as const,
      count: getUseCasesByCategory("background").length,
    },
    showcase: {
      title: "Product Showcase",
      description: "Display your products in lifestyle scenarios",
      icon: "CircleLarge" as const,
      count: getUseCasesByCategory("showcase").length,
    },
    branding: {
      title: "Branding & Cleanup",
      description: "Polish and perfect your product images",
      icon: "Settings" as const,
      count: getUseCasesByCategory("branding").length,
    },
    creative: {
      title: "Creative & Campaign",
      description: "Add artistic flair and special effects",
      icon: "Sparkles" as const,
      count: getUseCasesByCategory("creative").length,
    },
  };
};
