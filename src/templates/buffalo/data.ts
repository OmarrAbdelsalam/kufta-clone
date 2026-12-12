// Buffalo Burger template data (menu as shown on buffaloburger.com, Dec 2026).
export type BBCategory = { id: string; name: string; image: string };
export type BBItem = { id: string; slug: string; cat: string; name: string; desc: string; price: number; image: string };
export const categories: BBCategory[] = [
  { id: "offers", name: "العروض", image: "/buffalo/cats/offers.jpg" },
  { id: "new", name: "جديد", image: "/buffalo/cats/new.jpg" },
  { id: "burger", name: "برجر", image: "/buffalo/cats/burger.jpg" },
  { id: "chicken", name: "تشيكن", image: "/buffalo/cats/chicken.jpg" },
  { id: "keto", name: "ساندوتشات الكيتو- لايت", image: "/buffalo/cats/keto.jpg" },
  { id: "the-100", name: "The 100", image: "/buffalo/cats/the100.jpg" },
  { id: "sides", name: "اصناف جانبية", image: "/buffalo/cats/sides.jpg" },
  { id: "sauces", name: "صوصات", image: "/buffalo/cats/sauces.jpg" },
  { id: "desserts", name: "حلويات", image: "/buffalo/cats/desserts.jpg" },
  { id: "drinks", name: "مشروبات", image: "/buffalo/cats/drinks.jpg" },
];
export const items: BBItem[] = [
  { id: "bb-mix-n-match", slug: "mix-n-match", cat: "offers", name: "ميكس أند ماتش", desc: "إختيارك من ساندوتش 150 جرام من الساندوتشات المتاحة فى العرض مع فرينش فرايز و مشروب", price: 189, image: "/buffalo/products/mix-n-match.jpg" },
  { id: "bb-buff-one", slug: "buff-one", cat: "offers", name: "بف ون", desc: "إختيارك من ساندوتش 150 جرام مع فرينش فرايز", price: 175, image: "/buffalo/products/buff-one.jpg" },
  { id: "bb-the-og-combo", slug: "the-og-combo", cat: "offers", name: "The OG Combo", desc: "اختيارك من سندوتش 150 جرام مع فرينش فرايز ومشروب", price: 185, image: "/buffalo/products/the-og-combo.jpg" },
  { id: "bb-hammer-combo-200gm", slug: "hammer-combo-200gm", cat: "offers", name: "هامر كومبو - 200 جرام", desc: "إختيارك من ساندوتش 200 جرام مع فرينش فريز و مشروب غازي", price: 210, image: "/buffalo/products/hammer-combo.jpg" },
  { id: "bb-take-it-cheesy", slug: "take-it-cheesy", cat: "offers", name: "Take It Cheesy", desc: "إختيارك من إتنين ساندوتش 100 جرام في عيش بريوش مع كب شيدر صوص", price: 280, image: "/buffalo/products/take-it-cheesy.jpg" },
  { id: "bb-double-trouble", slug: "double-trouble", cat: "offers", name: "دبل تربل", desc: "إختيارك من 2 ساندوتش 150 جرام", price: 299, image: "/buffalo/products/double-trouble.jpg" },
  { id: "bb-apple-pie-offer", slug: "apple-pie-offer", cat: "offers", name: "عرض فطيرة التفاح", desc: "أضف 45 جنية فقط بدلاً من 60 جنية و أحصل على فطيرة تفاح مع طلبك", price: 45, image: "/buffalo/products/apple-pie-offer.jpg" },
  { id: "bb-kids-meal", slug: "kids-meal", cat: "offers", name: "وجبة أطفال", desc: "إختيارك من ساندوتش بيف أو تشيكن مع فرينش فرايز و عصير", price: 240, image: "/buffalo/products/kids-meal.jpg" },
  { id: "bb-king-mo", slug: "king-mo", cat: "offers", name: "كينج مو", desc: "2 ساندوتش 200 جرام و 2 بطاطس كبير و 2 مشروب", price: 499, image: "/buffalo/products/king-mo.jpg" },
  { id: "bb-4-in-the-box", slug: "4-in-the-box", cat: "offers", name: "فور ان ذا بوكس", desc: "4 ساندوتشات 200 جرام، 4 بطاطس هيروز و4 مشروب", price: 899, image: "/buffalo/products/four-in-the-box.jpg" },
  { id: "bb-truffle-permesan-fries", slug: "truffle-permesan-fries", cat: "new", name: "بطاطس ترافيل بارميزان", desc: "بطاطس مقلية ذهبية ومقرمشة، مغطاة بجبنة البارميزان وصوص الترافل الكريمي الغني.", price: 175, image: "/buffalo/products/truffle-parmesan-fries.jpg" },
  { id: "bb-mini-cookie-jar", slug: "mini-cookie-jar", cat: "new", name: "ميني كوكي چار", desc: "برطمان مليان كوكيز صغيرة بقطع الشوكولاتة، مناسب للمشاركة أو تستمتع بيه لوحدك.\"", price: 185, image: "/buffalo/products/mini-cookie-jar.jpg" },
  { id: "bb-freshman", slug: "freshman", cat: "new", name: "فريشمان", desc: "قطعتان برجر لحم مع جبن امريكي ، مخلل، بصل، كاتشب ومستردة، داخل خبز مارتن بالبطاطس الطري، بطعم كلاسيكي.!", price: 199, image: "/buffalo/products/freshman.jpg" },
  { id: "bb-chixersize", slug: "chixersize", cat: "new", name: "شيكسرسايز", desc: "فيليه دجاج مقرمش في خبز مارتن بالبطاطس الطري، مع مخلل مقرمش وصوص تشيكسرسايز المميز بطعم لذيذ. بكل قضمة", price: 199, image: "/buffalo/products/shakesercise.jpg" },
  { id: "bb-chili-philly-bites", slug: "chili-philly-bites", cat: "new", name: "شيلي فيلي بايتس", desc: "قطع مقرمشة من الجبنة الكريمي المقلية، محشوة بحشوة لذيذة ومقدمة مع صوص السويت تشيلي على الجانب.", price: 100, image: "/buffalo/products/chilly-philly-bites.jpg" },
  { id: "bb-crash-mash", slug: "crash-mash", cat: "new", name: "كراش ماش", desc: "قطع دجاج بونلس مقرمشة، مقلية حتى تصبح ذهبية ومقدمة مع صوص الباربكيو وصوص الرانش.", price: 150, image: "/buffalo/products/crash-mash.jpg" },
  { id: "bb-passion-fruit-cheesecake", slug: "passion-fruit-cheesecake", cat: "new", name: "باشون فروت تشيزكيك", desc: "باشون فروت تشيزكيك", price: 110, image: "/buffalo/products/passion-fruit-cheesecake.jpg" },
  { id: "bb-dino-nuggets", slug: "dino-nuggets", cat: "new", name: "وجبه داينو ناجتس", desc: "ناجتس دجاج مقرمشة على شكل ديناصورات.", price: 150, image: "/buffalo/products/dino-nuggets.jpg" },
  { id: "bb-shiitake-mushroom", slug: "shiitake-mushroom", cat: "burger", name: "شيتاكي مشروم", desc: "قطع المشروم السوتيه مع المايونيز الكريمي وجبنة شيدر وبرجر اللحم الصافي.", price: 215, image: "/buffalo/products/shiitake-mushroom.jpg" },
  { id: "bb-bacon-mushroom-jack", slug: "bacon-mushroom-jack", cat: "burger", name: "بيكون مشروم جاك", desc: "قطع من البيكون البقري مع صوص المايونيز الكريمي والجبنة الشيدر والمشروم السوتيه وبرجر اللحم الصافي.", price: 255, image: "/buffalo/products/bacon-mushroom-jack.jpg" },
  { id: "bb-old-school", slug: "old-school", cat: "burger", name: "أولد سكول", desc: "برجر اللحم الصافي مع الجبنة الشيدر وصوص البافالو الكريمي.", price: 205, image: "/buffalo/products/old-school.jpg" },
  { id: "bb-blue-cheese", slug: "blue-cheese", cat: "burger", name: "بلو تشيز", desc: "جبنة البلو ثشييز مع صوص المايونيز الكريمي وبرجر اللحم الصافي.", price: 205, image: "/buffalo/products/blue-cheese.jpg" },
  { id: "bb-the-rastafari", slug: "the-rastafari", cat: "burger", name: "راستافاري", desc: "بايتس الجبنة الشيدر المحشوه بالهالپنيو وصوص البافالو الكريمي و مع قطعة البرجر.", price: 225, image: "/buffalo/products/rastafari.jpg" },
  { id: "bb-the-secret-burger", slug: "the-secret-burger", cat: "burger", name: "سيكريت برجر", desc: "برجر مشوي مع البصل الكريسبي وصوص الباربيكيو بالبصل المكرمل والجبنة السيكريت الكريسبي وصوص البافالو الكريمي.", price: 235, image: "/buffalo/products/secret-burger.jpg" },
  { id: "bb-hitchhiker", slug: "hitchhiker", cat: "burger", name: "هيتش هيكر", desc: "قطع من الجبنة الموتزاريلا الكريسبي الصغيرة مع البيكون البقري والبرجر والكاتشاب والمسطرده وصوص البافالو الكريمي.", price: 250, image: "/buffalo/products/hitchhiker.jpg" },
  { id: "bb-x-urban", slug: "x-urban", cat: "burger", name: "اكس اربن", desc: "الجبنة الشيدر مع حلقات البصل المقرمشة وصوص الباربيكيو مع البيكون البقري، البصل المكرمل الحلو والبرجر المشـوي.", price: 250, image: "/buffalo/products/x-urban.jpg" },
  { id: "bb-charbroiled-bbq", slug: "charbroiled-bbq", cat: "burger", name: "تشاربرويلد باربيكيو", desc: "برجر لحم صافي مع البصل المكرمل الحلو وصوص الباربيكيو والجبنة الشيدر.", price: 210, image: "/buffalo/products/charbroiled-bbq.jpg" },
  { id: "bb-cholos", slug: "cholos", cat: "burger", name: "تشولوز", desc: "شرائح هالپينيو مع صوص السموكد والجبنة الشيدر وبرجر اللحم.", price: 210, image: "/buffalo/products/cholos.jpg" },
  { id: "bb-grungy", slug: "grungy", cat: "burger", name: "جرانچي", desc: "برجر اللحم الصافي مع الجبنة الشيدر وصوص الجرانچي مع طماطم، وبصل.", price: 205, image: "/buffalo/products/grunge.jpg" },
  { id: "bb-truffle-beef-burger", slug: "truffle-beef-burger", cat: "burger", name: "ترافل بيف برجر", desc: "قطع المشروم السوتيه و البصل الكرسبى والجبنة شيدر مع صوص الترافل وبرجر اللحم الصافي", price: 225, image: "/buffalo/products/truffle-beef.jpg" },
  { id: "bb-rastafari-chicken", slug: "rastafari-chicken", cat: "chicken", name: "راستافاري تشيكن", desc: "الدجاج الاستريبس المقرمشة بايتس الجبنة الشيدر المحشوه بالهالپينيو وصوص البافالو الكريمي.", price: 220, image: "/buffalo/products/rastafari-chicken.jpg" },
  { id: "bb-chicken-ditch", slug: "chicken-ditch", cat: "chicken", name: "تشيكن ديتش", desc: "صدور الدجاج المقرمشة مع البيكون البقري، مشروم سونية مع الجبنة الشيدر وسموكى باف صوص", price: 250, image: "/buffalo/products/chicken-ditch.jpg" },
  { id: "bb-cholos-chicken", slug: "cholos-chicken", cat: "chicken", name: "تشولوز تشيكن", desc: "الدجاج الاستريبس المقرمشة مع شرائح الهالپينيو وصوص البافالو الكريمي والجبنة الشيدر.", price: 210, image: "/buffalo/products/cholos-chicken.jpg" },
  { id: "bb-chicken-buster", slug: "chicken-buster", cat: "chicken", name: "تشيكن باستر", desc: "الدجاج الاستريبس المقرمشة مع صوص البافالو والجبنة الشيدر.", price: 205, image: "/buffalo/products/chicken-buster.jpg" },
  { id: "bb-chicken-mattress-sandwich", slug: "chicken-mattress-sandwich", cat: "chicken", name: "تشيكن ماتريس ساندوتش", desc: "قطعة من فيليه الفراخ الكرسبي، ميكس كرنب وجزر، شرائح الخيار المخلل، شرائح جبنة شيدر، وسمبل صوص", price: 225, image: "/buffalo/products/chicken-mattress.jpg" },
  { id: "bb-keto-lettuce-wrap", slug: "keto-lettuce-wrap", cat: "keto", name: "كيتو ليتوس راب", desc: "برجر اللحم الصافي داخل قطعه كامله من خس الكابوتشا مع الجبنة الشيدر ويقدم مع كب صوص البافالو الكريمي.", price: 235, image: "/buffalo/products/keto-lettuce-wrap.jpg" },
  { id: "bb-keto-shiitake-mushroom", slug: "keto-shiitake-mushroom", cat: "keto", name: "كيتو شيتاكي مشروم", desc: "مشروم سوتيه مع الجبنة الشيدر وبرجر اللحم الصافي داخل قطعه كامله من خس الكابوتشا ويقدم مع كب صوص المايونيز الكريمي.", price: 240, image: "/buffalo/products/keto-shiitake.jpg" },
  { id: "bb-skinny-buffalo", slug: "skinny-buffalo", cat: "keto", name: "سكيني بافالو", desc: "برجر مشوي مع جبنة شيدر، صوص الثاوزند ايلاند وعيش متعدد الحبوب.", price: 205, image: "/buffalo/products/skinny-buffalo.jpg" },
  { id: "bb-old-school-100gm", slug: "old-school-100gm", cat: "the-100", name: "أولد سكول 100 جرام", desc: "برجر اللحم الصافي مع الجبنة الشيدر وصوص البافالو الكريمي.", price: 145, image: "/buffalo/products/old-school-100.jpg" },
  { id: "bb-bacon-mushroom-jack-100gm", slug: "bacon-mushroom-jack-100gm", cat: "the-100", name: "بيكون مشروم جاك 100 جرام", desc: "قطع من البيكون البقري مع صوص المايونيز الكريمي والجبنة الشيدر والمشروم السوتيه وبرجر اللحم الصافي.", price: 195, image: "/buffalo/products/bacon-mushroom-jack-100.jpg" },
  { id: "bb-charbroiled-bbq-100gm", slug: "charbroiled-bbq-100gm", cat: "the-100", name: "تشاربرويلد باربيكيو 100 جرام", desc: "برجر لحم صافي مع البصل المكرمل الحلو وصوص الباربيكيو والجبنة الشيدر.", price: 160, image: "/buffalo/products/charbroiled-bbq-100.jpg" },
  { id: "bb-cholos-100gm", slug: "cholos-100gm", cat: "the-100", name: "تشولوز 100 جرام", desc: "شرائح هالپينيو مع صوص بافالو والجبنة الشيدر وبرجر اللحم.", price: 150, image: "/buffalo/products/cholos-100.jpg" },
  { id: "bb-grungy-100gm", slug: "grungy-100gm", cat: "the-100", name: "جرانچي 100 جرام", desc: "برجر اللحم الصافي مع الجبنة الشيدر وصوص الجرانچي مع طماطم، وبصل.", price: 145, image: "/buffalo/products/grunge-100.jpg" },
  { id: "bb-shiitake-mushroom-100gm", slug: "shiitake-mushroom-100gm", cat: "the-100", name: "شيتاكي مشروم 100 جرام", desc: "قطع المشروم السوتيه مع المايونيز الكريمي وجبنة شيدر وبرجر اللحم الصافي.", price: 160, image: "/buffalo/products/shiitake-100.jpg" },
  { id: "bb-truffle-beef-burger-100gm", slug: "truffle-beef-burger-100gm", cat: "the-100", name: "ترافل بيف برجر 100 جرام", desc: "قطع المشروم السوتيه و البصل الكرسبى والجبنة شيدر مع صوص الترافل وبرجر اللحم الصافي", price: 195, image: "/buffalo/products/truffle-100.jpg" },
  { id: "bb-large-french-fries", slug: "large-french-fries", cat: "sides", name: "فرينش فرايز لارج", desc: "", price: 60, image: "/buffalo/products/large-french-fries.jpg" },
  { id: "bb-blanco-fries", slug: "blanco-fries", cat: "sides", name: "بلانكو فرايز", desc: "فرينش فرايز مع كاتشاب ومايونيز وقطع البصل الفريش", price: 80, image: "/buffalo/products/blanco-fries.jpg" },
  { id: "bb-coleslaw", slug: "coleslaw", cat: "sides", name: "كول سلو", desc: "", price: 50, image: "/buffalo/products/coleslaw.jpg" },
  { id: "bb-fried-buffalo-wings", slug: "fried-buffalo-wings", cat: "sides", name: "بافالو وينجز مقلية", desc: "بافالو وينجز مقلية تقدم مع صوص الرانش أو الوينجز", price: 115, image: "/buffalo/products/buffalo-wings.jpg" },
  { id: "bb-cheddar-jalapeno-bites", slug: "cheddar-jalapeno-bites", cat: "sides", name: "بايتس الشيدر الهلابينيو", desc: "يقدم مع صوص الرانش", price: 105, image: "/buffalo/products/jalapeno-bites.jpg" },
  { id: "bb-cheesy-fries", slug: "cheesy-fries", cat: "sides", name: "تشيزي فرايز", desc: "يقدم مع صوص باربيكيو", price: 99, image: "/buffalo/products/cheesy-fries.jpg" },
  { id: "bb-cheese-onion-bomb", slug: "cheese-onion-bomb", cat: "sides", name: "حلقات البصل المحشية جبنة", desc: "حلقات بصل كاملة محشية بالجبنة ، تقدم مع صوص مجانا", price: 75, image: "/buffalo/products/cheese-onion-rings.jpg" },
  { id: "bb-onion-rings", slug: "onion-rings", cat: "sides", name: "حلقات البصل", desc: "حلقات بصل مقرمشة، متغلفة بتتبيلة ذهبية ومقلية لحد ما تبقى كرانشي من برة وطرية من جوة", price: 60, image: "/buffalo/products/onion-rings.jpg" },
  { id: "bb-chicken-tenders", slug: "chicken-tenders", cat: "sides", name: "تشيكن تندرز", desc: "قطع من تشيكن تندرز يقدم مع صوص الرانش", price: 140, image: "/buffalo/products/chicken-tenders.jpg" },
  { id: "bb-mozzarella-sticks", slug: "mozzarella-sticks", cat: "sides", name: "موتزاريلا ستيكس", desc: "يقدم مع صوص الرانش", price: 100, image: "/buffalo/products/mozzarella-sticks.jpg" },
  { id: "bb-mustard-cup", slug: "mustard-cup", cat: "sauces", name: "مستردة", desc: "", price: 15, image: "/buffalo/products/mustard.jpg" },
  { id: "bb-ketchup", slug: "ketchup", cat: "sauces", name: "كاتشب", desc: "", price: 10, image: "/buffalo/products/ketchup.jpg" },
  { id: "bb-cheddar-cheese-cup", slug: "cheddar-cheese-cup", cat: "sauces", name: "صوص جبنة شيدر", desc: "", price: 30, image: "/buffalo/products/cheddar-sauce.jpg" },
  { id: "bb-buffalo-sauce-cup", slug: "buffalo-sauce-cup", cat: "sauces", name: "بافالو صوص", desc: "", price: 15, image: "/buffalo/products/buffalo-sauce.jpg" },
  { id: "bb-mayonnaise-cup", slug: "mayonnaise-cup", cat: "sauces", name: "مايونيز", desc: "", price: 15, image: "/buffalo/products/mayonnaise.jpg" },
  { id: "bb-ranch-sauce-cup", slug: "ranch-sauce-cup", cat: "sauces", name: "رانش صوص", desc: "", price: 15, image: "/buffalo/products/ranch.jpg" },
  { id: "bb-thousand-island-sauce", slug: "thousand-island-sauce", cat: "sauces", name: "صوص ثاوزند ايلاند", desc: "", price: 15, image: "/buffalo/products/thousand-island.jpg" },
  { id: "bb-bbq-sauce-cup", slug: "bbq-sauce-cup", cat: "sauces", name: "صوص الباربيكيو", desc: "", price: 15, image: "/buffalo/products/bbq-sauce.jpg" },
  { id: "bb-blueberry-cheesecake", slug: "blueberry-cheesecake", cat: "desserts", name: "بلوبيري تشييزكيك", desc: "", price: 110, image: "/buffalo/products/blueberry-cheesecake.jpg" },
  { id: "bb-apple-pie", slug: "apple-pie", cat: "desserts", name: "فطيرة التفاح", desc: "فطيرة التفاح والقرفة", price: 60, image: "/buffalo/products/apple-pie.jpg" },
  { id: "bb-spoon-me-cookie", slug: "spoon-me-cookie", cat: "desserts", name: "Spoon Me Cookie", desc: "Cookie Dough With Chocolate", price: 250, image: "/buffalo/products/spoon-me-cookie.jpg" },
  { id: "bb-orange-juice", slug: "orange-juice", cat: "drinks", name: "عصير برتقال", desc: "", price: 90, image: "/buffalo/products/orange-juice.jpg" },
  { id: "bb-v-cola", slug: "v-cola", cat: "drinks", name: "ڤي كولا", desc: "ڤي كولا", price: 45, image: "/buffalo/products/v-cola.jpg" },
  { id: "bb-pure-apple-juice", slug: "pure-apple-juice", cat: "drinks", name: "عصير تفاح بيور", desc: "", price: 20, image: "/buffalo/products/apple-juice.jpg" },
  { id: "bb-v-cola-diet", slug: "v-cola-diet", cat: "drinks", name: "ڤي كولا دايت", desc: "ڤي كولا دايت", price: 45, image: "/buffalo/products/v-cola-diet.jpg" },
  { id: "bb-v7-lemon", slug: "v7-lemon", cat: "drinks", name: "ڤي ليمون", desc: "ڤي ليمون", price: 45, image: "/buffalo/products/v-lemon.jpg" },
  { id: "bb-water-bottle", slug: "water-bottle", cat: "drinks", name: "مياه معدنية", desc: "", price: 15, image: "/buffalo/products/water.jpg" },
];

export const slides = [
  { href: "/buffalo/menu/mix-n-match/", image: "/buffalo/slides/mix.jpg" },
  { href: "/buffalo/menu/double-trouble/", image: "/buffalo/slides/double.jpg" },
  { href: "/buffalo/menu/the-og-combo/", image: "/buffalo/slides/og.jpg" },
  { href: "/buffalo/menu/kids-meal/", image: "/buffalo/slides/kids.jpg" },
];

export const getItem = (slug: string) => items.find((i) => i.slug === slug);
export const getItemById = (id: string) => items.find((i) => i.id === id);
export const byCat = (cat: string) => items.filter((i) => i.cat === cat);

export type BBOption = { id: string; label: string; price: number; sub?: string; image?: string };
export type BBGroup = { id: string; title: string; required: boolean; max: number; kind: "pill" | "card" | "check"; options: BBOption[] };

const size: BBGroup = {
  id: "size",
  title: "الحجم",
  required: true,
  max: 1,
  kind: "pill",
  options: [
    { id: "150", label: "150 جرام", price: 0 },
    { id: "200", label: "200 جرام", price: 50 },
    { id: "400", label: "400 جرام", price: 155 },
  ],
};
const bread: BBGroup = {
  id: "bread",
  title: "خبز",
  required: true,
  max: 1,
  kind: "pill",
  options: [
    { id: "white", label: "عيش ابيض", price: 0 },
    { id: "brown", label: "عيش بني", price: 10 },
    { id: "lettuce", label: "خبز الخس", price: 35 },
  ],
};
const combo: BBGroup = {
  id: "combo",
  title: "اختيارات الكومبو",
  required: false,
  max: 1,
  kind: "card",
  options: [
    { id: "coleslaw", label: "كول سلو كومبو", sub: "كول سلو و مشروب", price: 62, image: "/buffalo/products/coleslaw.jpg" },
    { id: "rings", label: "حلقات البصل المقرمشة", sub: "حلقات البصل المقرمشة مع مشروب غازي و صوص", price: 81, image: "/buffalo/products/onion-rings.jpg" },
    { id: "fries", label: "كومبو فرينش فرايز", sub: "فرينش فرايز مع مشروب غازي و صوص", price: 90, image: "/buffalo/products/large-french-fries.jpg" },
    { id: "cheesy", label: "(تشيزي فرايز كومبو (فريتش فرايز", sub: "تشيزي فرينش فرايز مع مشروب غازي و صوص", price: 122, image: "/buffalo/products/cheesy-fries.jpg" },
  ],
};
const pieces: BBGroup = {
  id: "pieces",
  title: "قطع إضافية",
  required: false,
  max: 1,
  kind: "card",
  options: [
    { id: "none", label: "None", price: 0 },
    { id: "rings", label: "حلقات البصل", price: 60, image: "/buffalo/products/onion-rings.jpg" },
  ],
};
const extras: BBGroup = {
  id: "extras",
  title: "إضافات",
  required: false,
  max: 6,
  kind: "check",
  options: [
    { id: "salad", label: "علبة سلطة", price: 10 },
    { id: "pickles", label: "مخلل", price: 10 },
    { id: "jalapeno", label: "هالپينيو", price: 10 },
    { id: "cheddar", label: "جبنة شيدر", price: 15 },
    { id: "mushroom", label: "مشروم سوتية", price: 30 },
    { id: "bacon", label: "بيكون بقري", price: 60 },
  ],
};

/** Option groups per category, mirroring the product popup on the original site. */
export function groupsFor(item: BBItem): BBGroup[] {
  if (item.cat === "burger" || item.cat === "chicken") return [size, bread, combo, pieces, extras];
  if (item.cat === "keto" || item.cat === "the-100") return [bread, combo, extras];
  return [];
}

export const branches = [
  { id: 1, name: "بافالو برجر - الزمالك" },
  { id: 2, name: "بافالو برجر - المهندسين" },
  { id: 3, name: "بافالو برجر - مدينة نصر" },
  { id: 4, name: "بافالو برجر - التجمع الخامس" },
  { id: 5, name: "بافالو برجر - الشيخ زايد" },
  { id: 6, name: "بافالو برجر - المعادي" },
];

export const fmt = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(2));
