export type Product = {
  id: string;
  slug: string;
  category: string;
  name: string;
  nameEn: string;
  price: number;
  image: string;
  description?: string;
  /** Box products: pick a fixed number of sandwiches */
  choices?: { max: number; options: { name: string; extra?: number }[] };
  createdOrder: number;
};

export type Category = {
  slug: string;
  name: string;
  nameEn: string;
  image: string;
};

export const store = {
  name: "علي قديمو",
  tagline: "3la 2demo",
  logo: "/images/logo.jpg",
  cover: "/images/cover.jpg",
  instagram: "https://www.instagram.com/kufta.eg",
  serviceFee: 9,
  currency: "جنيه",
  currencyShort: "ج.م.",
};

export const promo = { code: "kufta3", text: "كوفتا خصم ٣٠٪", percent: 30 };

export const slides = [
  "/images/slides/s_a.jpg",
  "/images/slides/s_d.jpg",
  "/images/slides/s_c.jpg",
  "/images/slides/s_b.jpg",
  "/images/slides/s_e.jpg",
];

export const categories: Category[] = [
  { slug: "sandwiches-1", name: "ساندوتشات علي قديمه", nameEn: "Sandwiches", image: "/images/categories/cat1.jpg" },
  { slug: "boxes", name: "البوكسات", nameEn: "Boxes", image: "/images/categories/cat2.jpg" },
  { slug: "side-items-1", name: "الحرش جنب الاكل", nameEn: "Side items", image: "/images/categories/cat3.jpg" },
  { slug: "drinks-1", name: "الساقع", nameEn: "Drinks", image: "/images/categories/cat4.jpg" },
];

const boxChoices = {
  options: [
    { name: "كوفتا" },
    { name: "حواوشي" },
    { name: "حواوشي اسبايسي" },
    { name: "كفته عيش بني", extra: 5 },
    { name: "كفته عيش بني", extra: 5 },
  ],
};

const p = (
  category: string,
  slug: string,
  name: string,
  nameEn: string,
  price: number,
  image: string,
  createdOrder: number,
  extra: Partial<Product> = {},
): Product => ({
  id: `${category}/${slug}`,
  slug,
  category,
  name,
  nameEn,
  price,
  image: `/images/products/${image}.jpg`,
  createdOrder,
  ...extra,
});

export const products: Product[] = [
  p("sandwiches-1", "hawawshi-brown-bread", "حواوشى العيش البني", "Hawawshi brown bread", 80, "hawbrown", 7),
  p("sandwiches-1", "kofta-brown-bread", "كفته العيش البني", "Kofta brown bread", 80, "koftabrown", 6),
  p("sandwiches-1", "kufta-double-brown-bread", "كوفتا دبل العيش البني", "Kufta double brown bread", 140, "doublebrown", 5),
  p("sandwiches-1", "kufta-double", "كوفتا دابل", "Kufta double", 135, "double", 4),
  p("sandwiches-1", "kufta-1", "كوفتا", "Kufta", 75, "kufta", 1),
  p("sandwiches-1", "hawawshi", "حواوشي", "Hawawshi", 75, "haw", 2),
  p("sandwiches-1", "hawawshi-spicy", "حواوشي اسبايسي", "Hawawshi spicy", 75, "hawspicy", 3),

  p("boxes", "10-sandwiches-box", "بوكس ١٠ ساندوتشات", "10 Sandwiches Box", 700, "box10", 11, {
    description: "اختار من كوفتا و حواوشي",
    choices: { max: 10, ...boxChoices },
  }),
  p("boxes", "8-sandwiches-box", "بوكس ٨ ساندوتشات", "8 Sandwiches Box", 560, "box8", 10, {
    description: "اختار من كوفتا و حواوشي",
    choices: { max: 8, ...boxChoices },
  }),
  p("boxes", "4-sandwiches-box", "بوكس ٤ ساندوتشات", "4 Sandwiches Box", 290, "box4", 9, {
    description: "اختار من كوفتا و حواوشي",
    choices: { max: 4, ...boxChoices },
  }),
  p("boxes", "3-sandwiches-box-1", "بوكس ٣ ساندوتشات", "3 Sandwiches Box", 220, "box3", 8, {
    description: "اختار من كوفتا و حواوشي",
    choices: { max: 3, ...boxChoices },
  }),

  p("side-items-1", "whisky-salad", "ويسكي (مياة سلطة)", "Whisky (salad water)", 15, "whisky", 12),
  p("side-items-1", "mixed-pickles", "طرشي", "Mixed pickles", 10, "torshi", 13),
  p("side-items-1", "tahina", "طحينه", "Tahina", 15, "tahina", 14),
  p("side-items-1", "egyptian-salad", "سلطة بلدي", "Egyptian salad", 15, "salad", 15),
  p("side-items-1", "pickled-tomatoes", "طماطم مخلله", "Pickled tomatoes", 15, "tomato", 16),
  p("side-items-1", "pickled-cucumber", "خيار مخلل", "Pickled cucumber", 10, "cucumber", 17),
  p("side-items-1", "spicy-tahina", "سبايسي طحينه", "Spicy tahina", 15, "spicytahina", 18),

  p("drinks-1", "rayeb-kiwi-passion-fruit", "رايب كيوي وباشون فروت", "Rayeb kiwi & passion fruit", 30, "kiwi", 19),
  p("drinks-1", "mineral-water", "مياه معدنية", "Mineral water", 15, "water", 20),
  p("drinks-1", "soft-drink", "حاجة ساقعة", "Soft drink", 25, "cola", 21),
  p("drinks-1", "rayeb-blueberry-lemon", "رايب بلوبيري و ليمون", "Rayeb blueberry & lemon", 30, "blueberry", 22),
];

/** "Usually bought with" / "You may also like" list, in the original's order */
export const upsellIds = [
  "drinks-1/rayeb-blueberry-lemon",
  "side-items-1/pickled-tomatoes",
  "side-items-1/egyptian-salad",
  "sandwiches-1/hawawshi",
  "side-items-1/tahina",
  "drinks-1/rayeb-kiwi-passion-fruit",
  "sandwiches-1/kufta-double",
  "side-items-1/whisky-salad",
  "sandwiches-1/hawawshi-spicy",
  "sandwiches-1/hawawshi-brown-bread",
];

export const boxUpsellIds = [
  "drinks-1/rayeb-blueberry-lemon",
  "side-items-1/spicy-tahina",
  "side-items-1/pickled-cucumber",
  "side-items-1/egyptian-salad",
  "side-items-1/tahina",
  "drinks-1/rayeb-kiwi-passion-fruit",
];

export type Branch = { id: number; name: string; address?: string; lat?: number; lng?: number };

/** Pickup list order (as shown in the order options sheet) */
export const pickupBranches: Branch[] = [
  { id: 149, name: "٦ اكتبور" },
  { id: 146, name: "سيتي سنتر الماظه" },
  { id: 139, name: "الدقي", address: "قطعة -، شارع Wezaret El Zeraha st، مبنى 2", lat: 30.0459193362743, lng: 31.2117231872374 },
  { id: 155, name: "العبور" },
  { id: 160, name: "الشروق" },
  { id: 163, name: "الهرم" },
  { id: 144, name: "هايد بارك- التجمع الخامس" },
  { id: 143, name: "المعادي" },
  { id: 152, name: "مدينتي" },
  { id: 141, name: "محطه الرمل" },
  { id: 151, name: "المنصورة" },
  { id: 312, name: "المقطم" },
  { id: 140, name: "مدينه نصر - اي زون مول" },
  { id: 147, name: "القاهرة الجديدة - شيل اوت" },
  { id: 142, name: "القاهرة الجديدة - جي٧" },
  { id: 154, name: "اكتوبر - الوحات" },
  { id: 145, name: "الشيخ زايد - واصله دهشور" },
  { id: 153, name: "شيراتون - انقره" },
  { id: 150, name: "طنطا" },
  { id: 162, name: "تيفولي بلازا" },
  { id: 148, name: "زمالك - صن مول" },
];

/** Branch order on the store info page */
export const contactBranchIds = [139, 140, 141, 142, 143, 144, 145, 146, 147, 148, 149, 150, 151, 152, 153, 154, 155, 160, 161, 162, 163, 164, 312];
export const extraBranches: Branch[] = [
  { id: 161, name: "روضه زايد" },
  { id: 164, name: "وسط البلد" },
];

export const allBranches = [...pickupBranches, ...extraBranches];

export const reviews = [
  { name: "Ahmed", stars: 5, when: "هذه السنة", text: "الأكل طعمه حلو جداً" },
];

export const footerPages = [
  { slug: "terms", title: "شروط الخدمة" },
  { slug: "privacy", title: "سياسة الخصوصية" },
  { slug: "contact", title: "تواصل معنا" },
  { slug: "delivery-policy", title: "سياسة التوصيل والإلغاء" },
];

export const getProduct = (category: string, slug: string) =>
  products.find((x) => x.category === category && x.slug === slug);
export const getById = (id: string) => products.find((x) => x.id === id);
export const byCategory = (slug: string) => products.filter((x) => x.category === slug);
export const formatPrice = (n: number) => n.toFixed(2);
