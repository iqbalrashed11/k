// Furniture showroom banners and woodworking SVG icons.
const furnitureSvg = paths => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" stroke="#744522" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`
)}`;

const furnitureIcons = {
  bed: furnitureSvg('<path d="M8 44V24h8v12h32V24h8v20M8 36h48M12 44v8m40-8v8M17 25v8m27-8v8"/>'),
  door: furnitureSvg('<path d="M17 55V10h31v45M22 55V15h21v40M35 34h1"/>'),
  wardrobe: furnitureSvg('<path d="M12 9h40v46H12zM32 9v46m-6-25h1m10 0h1"/>'),
  dressing: furnitureSvg('<path d="M19 11h26v26H19zM23 15h18v18H23zM24 37v18m16-18v18M15 55h34M26 44h12"/>'),
  sofa: furnitureSvg('<path d="M12 31v-9a5 5 0 0 1 5-5h30a5 5 0 0 1 5 5v9a5 5 0 0 1 4 5v12H8V36a5 5 0 0 1 4-5Zm0 0h40M14 48v6m36-6v6"/>'),
  dining: furnitureSvg('<path d="M12 20h40v8H12zM18 28v26m28-26v26M8 54h48M17 12v8m30-8v8"/>'),
  cabinet: furnitureSvg('<path d="M10 15h44v34H10zM15 20h34v24H15zM24 49v6m16-6v6m-20-18h4m20 0h4"/>'),
  polish: furnitureSvg('<path d="M20 11h24l-3 15H23l-3-15Zm5 15v20a7 0 0 0 14 0V26m-7 20v9m-9 0h18"/>'),
  custom: furnitureSvg('<path d="m32 8 5 12 13 1-10 8 3 13-11-7-11 7 3-13-10-8 13-1 5-12Zm-22 40h44v8H10z"/>')
};

const SITE_MEDIA = {
  siteVersion: 2,
  logoSvg: furnitureSvg('<path d="M8 44V24h8v12h32V24h8v20M8 36h48M12 44v8m40-8v8m-28-25h16"/>'),
  banners: [
    { id: "b1", image: "assets/banners/1000013688_compressed.webp" }
  ],
  categories: {
    all: furnitureIcons.cabinet,
    bedroom: furnitureIcons.bed,
    door: furnitureIcons.door,
    storage: furnitureIcons.wardrobe,
    dressing: furnitureIcons.dressing,
    living: furnitureIcons.sofa,
    dining: furnitureIcons.dining,
    custom: furnitureIcons.custom
  },
  serviceIcons: {
    1: furnitureIcons.bed,
    2: furnitureIcons.door,
    3: furnitureIcons.wardrobe,
    4: furnitureIcons.wardrobe,
    5: furnitureIcons.dressing,
    6: furnitureIcons.sofa,
    7: furnitureIcons.dining,
    8: furnitureIcons.cabinet,
    9: furnitureIcons.bed,
    10: furnitureIcons.wardrobe,
    11: furnitureIcons.custom
  },
  icons: {
    craft: furnitureIcons.polish,
    custom: furnitureIcons.custom,
    finish: furnitureIcons.polish
  },
  serviceTitles: {
    1: "চিটাগং সেগুন কাঠের সেমিবক্স খাট",
    2: "চিটাগং সেগুন কাঠের দরজার পাল্লা",
    3: "পার্টের আলমিরা",
    4: "পার্টের আলমিরা",
    5: "চিটাগং সেগুন কাঠের ড্রেসিং টেবিল",
    6: "চিটাগং সেগুন কাঠের সোফা সেট",
    7: "চিটাগং সেগুন কাঠের ডাইনিং টেবিল",
    8: "চিটাগং সেগুন কাঠের সোফা সেট",
    9: "চিটাগং সেগুন কাঠের ডাইনিং টেবিল সেট",
    10: "ওয়াল কেবিনেট ও শোকেস",
    11: "চিটাগং সেগুন কাঠের বক্স খাট"
  },
  servicePhotos: {
    1: "assets/photos/Create_3D_product_photo_bb1a7134.jpg",
    2: "assets/photos/Creating_photo_with_three_doors_c3827bdc.jpg",
    3: "assets/photos/Combining_four_product_photos_5a0f18cf.jpg",
    4: "assets/photos/photo_2026-12-01_18-55-49_HD_Compressed.webp",
    5: "assets/photos/Remove_background_to_make_PNG_407ebbad.jpg",
    6: "assets/photos/1000013630_compressed.webp",
    7: "assets/photos/White_background_product_photo_e…_1e7ac46e.jpg",
    8: "assets/photos/1000013658_compressed.webp",
    9: "assets/photos/1000013642_compressed.webp",
    10: "assets/photos/1000013657_compressed.webp",
    11: "assets/photos/1000013670_compressed.webp"
  },
  youtubeVideoUrl: ""
};
