// Papa John's Egypt template data (menu as shown on papajohnsegypt.com, Dec 2026).
export type PJRow = { label: string; price: number };
export type PJTab = { id: string; label: string; groups: { title: string; rows: PJRow[] }[] };
export type PJItem = {
  id: string;
  slug: string;
  cat: "pizzas" | "appetizers" | "desserts" | "beverages";
  name: string;
  desc: string;
  image: string;
  isNew?: boolean;
  /** pizzas: crust tabs; others: plain rows in a grey box */
  tabs?: PJTab[];
  rows?: PJRow[];
  priceText: string;
};

const S = "صغير", M = "وسط", L = "كبير", F = "عائلي";

function pizzaTabs(s: number, m: number, l: number, f?: number): PJTab[] {
  const orig: PJRow[] = [{ label: S, price: s }, { label: M, price: m }, { label: L, price: l }];
  if (f) orig.push({ label: F, price: f });
  const ml = (dm: number, dl: number): PJRow[] => [{ label: M, price: m + dm }, { label: L, price: l + dl }];
  return [
    { id: "original", label: "اوريجينال", groups: [{ title: "اوريجينال كرست", rows: orig }] },
    { id: "pan", label: "بان", groups: [{ title: "كلاسيك بان كرست", rows: ml(0, 0) }, { title: "إيتاليان بان كرست", rows: ml(15, 25) }] },
    {
      id: "stuffed",
      label: "ستافد",
      groups: [
        { title: "تشيز ستافد كرست", rows: ml(75, 85) },
        { title: "هالبينو تشيز ستافد كرست", rows: ml(80, 90) },
        { title: "بيبروني تشيز ستافد كرست", rows: ml(105, 125) },
      ],
    },
    { id: "cot", label: "تشيز اون توب", groups: [{ title: "تشيز اون توب كرست", rows: ml(40, 55) }] },
    { id: "thin", label: "ثن اند كرنشي", groups: [{ title: "ثن اند كرنشي كرست", rows: ml(0, 0) }, { title: "توين ثن اند كرنشي كرست", rows: ml(80, 150) }] },
  ];
}
const familyOnly = (p: number): PJTab[] => [{ id: "original", label: "اوريجينال", groups: [{ title: "اوريجينال كرست", rows: [{ label: F, price: p }] }] }];

type P = [slug: string, name: string, desc: string, img: string, prices: [number, number, number, number?] | number, isNew?: boolean];
const pizzas: P[] = [
  ["family-mix-1", "فاميلي ٤×٤ ميكس ١", "أربع أنواع بيتزا في بيتزا عائلية واحدة (سوبر بابا، تشيكن باربيكيو، جاردن سبيشال، ومارجريتا)", "family-mix-1", 460],
  ["family-mix-2", "فاميلي ٤×٤ ميكس ٢", "أربع أنواع بيتزا في بيتزا عائلية واحدة (تشيكن سوبر بابا / بيبروني / مارجريتا / جاردن سبيشال)", "family-mix-2", 460],
  ["chicken-ranch-pepperoni", "تشيكن رانش - نكهة البيبروني", "دجاج مشوي, طماطم, مشروم طازج, صوص الرانش بنكهة البيبروني", "ranch-pepperoni", [222, 298, 390, 550], true],
  ["chicken-ranch-smoked", "تشيكن رانش - نكهة مدخنة", "دجاج مشوي, طماطم, مشروم طازج, صوص الرانش بنكهة الجبنة المدخنة", "ranch-smoked", [222, 298, 390, 550], true],
  ["chicken-ranch-korean", "تشيكن رانش - نكهة كورية حاره", "دجاج مشوي, طماطم, مشروم طازج, صوص الرانش بنكهة كورية حاره", "ranch-korean", [222, 298, 390, 550], true],
  ["margherita", "مارجريتا", "جبنة موتزاريلا و صوص البيتزا", "margherita", [123, 196, 284, 360]],
  ["six-cheese", "6 تشيز", "ست انواع لذيذه من الجبن فى بيتزا واحده (جوده، شيدر،رومانوا، موتزاريلا ،ايدام،امنتال)", "six-cheese", [208, 281, 369, 500]],
  ["smoked", "البيتزا المدخنه", "لحم بتلو مدخن, جبن مدخن, بصل, جبنة جودة, جبنة شيدر, صوص الكريمه", "smoked", [208, 281, 369, 500]],
  ["three-cheese", "3 تشيز 2X توبينج", "ثلاثه انواع من الجبن مع اضافتين من اختيارك (خضروات، لحوم، أو دجاج)", "three-cheese", [208, 281, 369]],
  ["spicy-chicken-ranch", "سبايسي تشيكن رانش", "دجاج مشوي, طماطم, مشروم طازج, هالبينو, صوص الرانش", "spicy-chicken-ranch", [212, 287, 377, 525]],
  ["spicy-pepperoni-ranch", "سبايسي بيبرونى رانش", "بيبروني، هالبينو، جبنة موزاريلا و صوص الرانش", "spicy-pepperoni-ranch", [212, 287, 377, 525]],
  ["smoky-ranch", "سموكي رانش", "جبن مدخن فلفل اخضر بصل جبنة موتزاريلا صوص رانش دجاج مشوي, سجق الدجاج", "smoky-ranch", [212, 287, 377, 525]],
  ["super-papa", "سوبر بابا", "بيبرونى, سجق ايطالي, لحم بتلو مدخن, بصل, فلفل اخضر, مشروم طازج, زيتون اسود", "super-papa", [178, 251, 339, 535]],
  ["pepperoni", "بيبرونى", "كمية أكثر من البيبرونى مع كمية إضافية من الجبنة الموتزاريلا", "pepperoni", [178, 251, 339, 500]],
  ["little-italy", "ليتل ايطالى", "بيبرونى, سجق ايطالي, مشروم طازج, زيتون اسود, زعتر", "little-italy", [178, 251, 339]],
  ["cheese-burger", "تشيز برجر", "سجق ايطالى, طماطم, بصل, جبنة موتزاريلا مع صوص البرجر", "cheese-burger", [178, 251, 339]],
  ["chicken-super-papa", "تشيكن سوبر بابا", "دجاج مشوي, سجق الدجاج, بيبرونى الدجاج, بصل, فلفل اخضر, مشروم طازج, زيتون اسود", "chicken-super-papa", [178, 251, 339, 500]],
  ["chicken-ranch-super-papa", "تشيكن رانش سوبر بابا", "دجاج مشوي, سجق الدجاج, بيبرونى الدجاج, بصل, فلفل اخضر, مشروم طازج, زيتون اسود، صوص الرانش", "chicken-ranch-super-papa", [178, 251, 339, 500]],
  ["chicken-bbq", "تشيكن باربكيو", "دجاج مشوي, بصل, مشروم طازج, صوص الباربكيو", "chicken-bbq", [178, 251, 339, 500]],
  ["poppers-ranch", "بيكون اند سبايسي رانش تشيكن بوبرز", "بيف بيكون، تشيكن بوبرز، بصل، هالابينو، جبنة موزاريلا مع صوص الرانش.", "poppers-ranch", [217, 294, 387]],
  ["poppers-bbq", "بيكون اند باربكيو تشيكن بوبرز", "بيف بيكون، تشيكن بوبرز، بصل، جبنة موزاريلا، صوص رانش وصوص باربكيو.", "poppers-bbq", [217, 294, 387]],
  ["poppers-buffalo", "بيكون آند سبايسي بافلو تشيكن بوبرز", "بيف بيكون، تشيكن بوبرز، بصل، هالابينو، جبنة موزاريلا، وصوص رانش مع صوص بافلو.", "poppers-buffalo", [217, 294, 387]],
  ["garden-special", "جاردن سبيشيال", "طماطم, بصل, فلفل اخضر, مشروم طازج, زيتون اسود", "garden", [178, 251, 339, 500]],
  ["ranch-garden-special", "رانش جاردن سبيشيال", "طماطم, بصل, فلفل اخضر, مشروم طازج, زيتون اسود, صوص الرانش", "ranch-garden", [178, 251, 339, 500]],
  ["tuna", "بيتزا التونة", "تونة, طماطم, بصل, فلفل اخضر", "tuna", [188, 256, 411]],
  ["tuna-ranch", "تونة رانش", "تونة, طماطم, بصل, فلفل اخضر, صوص الرانش", "tuna-ranch", [188, 256, 411]],
];

type O = [slug: string, name: string, desc: string, img: string, rows: PJRow[]];
const appetizers: O[] = [
  ["breadsticks", "بريد ستيكس", "اصابع من عجينة بابا جونز الطازجة مخبوزة وتقدم مع صوص الباربيكيو.", "breadsticks", [{ label: "", price: 56 }]],
  ["cheesy-breadsticks", "تشيزي بريد ستيكس", "اصابع من عجينة بابا جونز الطازجة مخبوزة وتقدم مع صوص الباربيكيو.", "cheesy-breadsticks", [{ label: "", price: 86 }]],
  ["cheese-sticks", "تشيز ستيكس", "عجينة بابا جونز الطازجة مع خليط لذيذ من صوص الثوم و الجبنة الموتزاريلا تقدم مع صوص الباربيكيو.", "cheese-sticks", [{ label: "", price: 111 }]],
  ["potato-wedges", "بطاطس ودجز", "بطاطس ودچز ذهبية ومتبلة", "wedges", [{ label: "", price: 95 }]],
  ["papa-platter", "بابا بلاتر", "بطاطس ويدجز + تشيز رولز 8 قطع + تشيكن بوبرز 5 قطع + أجنحة دجاج 6 قطع + 1 صوص", "papa-platter", [{ label: "", price: 300 }]],
  ["chicken-wings", "اجنحة الدجاج المشوية", "أجنحة دجاج متبلة ولذيذة تُقدَّم مع صوص الباربكيو. متوفرة: أورجينال، باربكيو، أو بافلو.", "chicken-wings", [{ label: "6 قطع", price: 140 }, { label: "10 قطع", price: 226 }]],
  ["chicken-poppers", "تشيكن بوبرز", "9 قطع من صدور الدجاج الذهبية و اللذيذة مخبوزة تقدم مع صوص الرانش", "chicken-poppers", [{ label: "9 قطع", price: 188 }]],
];
const desserts: O[] = [
  ["cookies-cream-papadias", "كوكيز اند كريم كرانشي بابادياس", "كريسبي ساندويتش عجينة محشو بحشوة التشيز كيك، كوكيز مفرومة مع صلصة الشوكولاتة", "papadias", [{ label: "", price: 120 }]],
  ["cookies-cream-rolls", "كوكيز اند كريم رولز", "", "cookies-rolls", [{ label: "", price: 110 }]],
  ["chocolate-pie", "فطيرة شيكولاتة", "", "chocolate-pie", [{ label: "", price: 95 }]],
  ["choco-rolls", "شوكو رولز", "", "choco-rolls", [{ label: "", price: 79 }]],
];
const beverages: O[] = [
  ["cola", "كولا", "", "cola", [{ label: "كولا ٣٠٠ مل", price: 30 }, { label: "كولا ٥٠٠ مل", price: 40 }, { label: "كولا ١ لتر", price: 60 }]],
  ["water", "مياه معدنية", "", "dasani", [{ label: "صغير", price: 20 }]],
];

const img = (n: string) => `/papajohns/products/${n}.jpg`;
export const items: PJItem[] = [
  ...pizzas.map(([slug, name, desc, im, p, isNew]): PJItem => {
    const tabs = typeof p === "number" ? familyOnly(p) : pizzaTabs(p[0], p[1], p[2], p[3]);
    return { id: `pj-${slug}`, slug, cat: "pizzas", name, desc, image: img(im), isNew, tabs, priceText: typeof p === "number" ? `${p} ج.م` : `يبدأ من ${p[0]} ج.م` };
  }),
  ...([["appetizers", appetizers], ["desserts", desserts], ["beverages", beverages]] as const).flatMap(([cat, list]) =>
    list.map(([slug, name, desc, im, rows]): PJItem => ({ id: `pj-${slug}`, slug, cat, name, desc, image: img(im), rows, priceText: `${rows[0].price} ج.م` })),
  ),
];

export const categories = [
  { id: "pizzas", title: "البيتزا", href: "/papajohns/pizzas/" },
  { id: "appetizers", title: "المقبلات", href: "/papajohns/appetizers/" },
  { id: "desserts", title: "الحلويات", href: "/papajohns/desserts/" },
  { id: "beverages", title: "المشروبات", href: "/papajohns/beverages/" },
] as const;

/** Menu dropdown, in the original order. Sections the template doesn't have point to the closest page. */
export const menuLinks = [
  { title: "جديد رولز سكواد", href: "/papajohns/desserts/" },
  { title: "العروض", href: "/papajohns/" },
  { title: "البيتزا", href: "/papajohns/pizzas/" },
  { title: "المقبلات", href: "/papajohns/appetizers/" },
  { title: "كرانشي بابادياس", href: "/papajohns/desserts/" },
  { title: "السلطات", href: "/papajohns/appetizers/" },
  { title: "الصوص", href: "/papajohns/appetizers/" },
  { title: "المشروبات", href: "/papajohns/beverages/" },
  { title: "الحلويات", href: "/papajohns/desserts/" },
];

export const slides = [
  { image: "/papajohns/slides/s1.jpg", href: "/papajohns/pizzas/" },
  { image: "/papajohns/slides/s2.jpg", href: "/papajohns/pizzas/" },
  { image: "/papajohns/slides/s3.jpg", href: "/papajohns/pizzas/" },
  { image: "/papajohns/slides/s4.jpg", href: "/papajohns/pizzas/" },
];

export const branches = [
  { id: 1, name: "بابا جونز - الزمالك" },
  { id: 2, name: "بابا جونز - المعادي" },
  { id: 3, name: "بابا جونز - مدينة نصر" },
  { id: 4, name: "بابا جونز - الشيخ زايد" },
  { id: 5, name: "بابا جونز - التجمع الخامس" },
];

export const byCat = (cat: string) => items.filter((i) => i.cat === cat);
export const getItemById = (id: string) => items.find((i) => i.id === id);
