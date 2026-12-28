// ข้อมูลสถานที่ทั้งหมดของตู้ แก้ข้อความหรือเพิ่มสถานที่ได้ที่ไฟล์นี้ไฟล์เดียว
// img = รูปในโฟลเดอร์ img/  ·  credit = ชื่อช่างภาพและสัญญาอนุญาต (แสดงในหน้าข้อมูลเกาะ)  ·  art = รูปการ์ดหมวด  ·  pos = จุดโฟกัสของรูป (ถ้ารูปเป็นแนวตั้ง)  ·  map = คำค้นที่ใช้สร้าง QR เปิด Google Maps

const CATEGORIES = [
  { id: "waterfall", icon: "💧", art: "ui/categories/waterfall.webp", img: "img/p05.jpg", th: "น้ำตก", en: "Waterfalls" },
  { id: "sea", icon: "🏖️", art: "ui/categories/beach.webp", img: "img/p01.jpg", th: "ทะเล", en: "Beaches" },
  { id: "temple", icon: "🛕", art: "ui/categories/temple.webp", img: "img/p07.jpg", th: "วัด", en: "Temples" },
  { id: "island", icon: "🏝️", art: "ui/categories/island.webp", img: "img/p11.jpg", th: "เกาะ", en: "Islands" },
  { id: "view", icon: "📸", art: "ui/categories/viewpoint.webp", img: "img/p09.jpg", th: "จุดชมวิว", en: "Viewpoints" },
];

// รูปการ์ดหมวด "กิจกรรม" บนหน้าหลัก
const ACTIVITY_ART = "ui/categories/activities.webp";

// สถานที่แนะนำบนหน้าหลัก 4 แห่ง
// 1) ถ้าตู้มีสถิติเปิดหน้ารายละเอียดใน 30 วันล่าสุดพอ (รวมอย่างน้อย RANK_MIN_VIEWS ครั้ง และอย่างน้อย 4 สถานที่) จะเรียงตามสถิติจริง
// 2) ถ้าไม่พอ ใช้รายการตามฤดูกาลด้านล่าง (เจ้าหน้าที่เปลี่ยนเป็นรายการที่กรอกเองได้ในหน้าตั้งค่า)
const RANK_MIN_VIEWS = 10;
const SEASONAL_PICKS = {
  source: "Met Office (UK) Thailand holiday weather: Gulf coast incl. Ko Samui, rain Oct–Jan, heaviest in Nov",
  short: "Met Office (UK)",
  sourceUrl: "https://weather.metoffice.gov.uk/travel/holiday-weather/asia/thailand",
  updated: "2026-12-28",
  seasons: [
    { months: [10, 11, 12, 1], ids: [5, 7, 8, 10],
      th: "ช่วงมรสุม ฝนชุก น้ำตกสวย วัดเที่ยวได้แม้ฝนตก", en: "Rainy season: waterfalls at their best, temples rain or shine" },
    { months: [2, 3, 4, 5, 6, 7, 8, 9], ids: [1, 12, 9, 7],
      th: "ช่วงฝนน้อย ทะเลสงบ เหมาะกับชายหาด เกาะ และจุดชมวิว", en: "Drier months: calm sea for beaches, islands, viewpoints" },
  ],
};

const PLACES = [
  {
    id: 1, cats: ["sea"], img: "img/p01.jpg",
    map: "Chaweng Beach, Koh Samui",
    th: { name: "หาดเฉวง", area: "ต.บ่อผุด อ.เกาะสมุย จ.สุราษฎร์ธานี",
      desc: "หาดที่มีชื่อเสียงและคึกคักที่สุดของเกาะสมุย หาดทรายขาวละเอียด น้ำทะเลใส มีกิจกรรมทางน้ำ ร้านอาหาร บาร์ และที่พักมากมาย",
      best: "พฤศจิกายน – เมษายน", tip: "มาช่วงเย็นชมพระอาทิตย์ตกและถนนคนเดินเฉวง" },
    en: { name: "Chaweng Beach", area: "Bo Phut, Ko Samui, Surat Thani",
      desc: "Koh Samui's most famous and lively beach, with fine white sand, clear water, water sports and plenty of restaurants, bars and hotels.",
      best: "November – April", tip: "Come in the evening for the sunset and the Chaweng walking street." },
  },
  {
    id: 2, cats: ["sea"], img: "img/p02.jpg",
    map: "Bophut Beach, Koh Samui",
    th: { name: "หาดบ่อผุด", area: "ต.บ่อผุด อ.เกาะสมุย จ.สุราษฎร์ธานี",
      desc: "หาดเงียบสงบ น้ำทะเลใส เหมาะสำหรับการพักผ่อน มีหมู่บ้านชาวประมง วิวพระอาทิตย์ตกสวยงาม",
      best: "พฤศจิกายน – เมษายน", tip: "เดินเล่นชมหมู่บ้านชาวประมง และชิมอาหารทะเลสด ๆ" },
    en: { name: "Bophut Beach", area: "Bo Phut, Ko Samui, Surat Thani",
      desc: "A calm beach with clear water, perfect for relaxing, beside a fishing village with beautiful sunsets.",
      best: "November – April", tip: "Stroll through the Fisherman's Village and try fresh seafood." },
  },
  {
    id: 3, cats: ["sea"], img: "img/p03.jpg",
    map: "Maenam Beach, Koh Samui",
    th: { name: "หาดแม่น้ำ", area: "ต.แม่น้ำ อ.เกาะสมุย จ.สุราษฎร์ธานี",
      desc: "หาดยาวเงียบสงบ บรรยากาศเป็นธรรมชาติ น้ำทะเลใส เหมาะกับการพักผ่อนและชมวิวสวย ๆ",
      best: "พฤศจิกายน – เมษายน", tip: "เหมาะสำหรับครอบครัวและคนที่ต้องการความสงบ" },
    en: { name: "Maenam Beach", area: "Maenam, Ko Samui, Surat Thani",
      desc: "A long, quiet beach with a natural atmosphere and clear water, great for relaxing and enjoying the view.",
      best: "November – April", tip: "Ideal for families and anyone looking for peace and quiet." },
  },
  {
    id: 4, cats: ["sea"], img: "img/p04.jpg", credit: { by: "Damian Moore", license: "CC BY 2.0" },
    map: "Choeng Mon Beach, Koh Samui",
    th: { name: "หาดเชิงมน", area: "ต.บ่อผุด อ.เกาะสมุย จ.สุราษฎร์ธานี",
      desc: "หาดเล็ก ๆ บรรยากาศเงียบสงบ น้ำทะเลใส เหมาะสำหรับการพักผ่อน ว่ายน้ำ และพายคายัค",
      best: "พฤศจิกายน – เมษายน", tip: "มาช่วงเย็นชมพระอาทิตย์ตกสวยมาก" },
    en: { name: "Choeng Mon Beach", area: "Bo Phut, Ko Samui, Surat Thani",
      desc: "A small, peaceful beach with clear water, great for relaxing, swimming and kayaking.",
      best: "November – April", tip: "Come in the evening for a beautiful sunset." },
  },
  {
    id: 5, cats: ["waterfall"], img: "img/p05.jpg",
    map: "Na Mueang Waterfall, Koh Samui",
    th: { name: "น้ำตกหน้าเมือง", area: "ต.หน้าเมือง อ.เกาะสมุย จ.สุราษฎร์ธานี",
      desc: "น้ำตกขนาดกลาง บรรยากาศร่มรื่น มีน้ำไหลตลอดปี เหมาะสำหรับการเล่นน้ำและพักผ่อนท่ามกลางธรรมชาติ",
      best: "มิถุนายน – ธันวาคม", tip: "สวมรองเท้าที่เหมาะสม ทางเดินอาจลื่น" },
    en: { name: "Na Mueang Waterfall", area: "Na Mueang, Ko Samui, Surat Thani",
      desc: "A medium-sized waterfall in a shady forest with water all year round, great for a swim and a rest in nature.",
      best: "June – December", tip: "Wear suitable shoes. The path can be slippery." },
  },
  {
    id: 6, cats: ["view"], img: "img/p06.jpg",
    map: "Hin Ta Hin Yai, Koh Samui",
    th: { name: "หินตาหินยาย", area: "ต.ละไม อ.เกาะสมุย จ.สุราษฎร์ธานี",
      desc: "หินธรรมชาติที่เกิดจากการกัดเซาะของคลื่นลม เป็นสัญลักษณ์แห่งความรักและโชคลาภ",
      best: "ตลอดทั้งปี", tip: "แวะถ่ายรูปช่วงเย็น วิวสวยมาก" },
    en: { name: "Hin Ta & Hin Yai Rocks", area: "Lamai, Ko Samui, Surat Thani",
      desc: "Natural rock formations shaped by wind and waves, a local symbol of love and good fortune.",
      best: "All year round", tip: "Stop by for photos in the evening. The view is beautiful." },
  },
  {
    id: 7, cats: ["temple"], img: "img/p07.jpg",
    map: "Big Buddha Temple Wat Phra Yai, Koh Samui",
    th: { name: "วัดพระใหญ่", area: "ต.บ่อผุด อ.เกาะสมุย จ.สุราษฎร์ธานี",
      desc: "วัดสำคัญของเกาะสมุย มีพระพุทธรูปองค์ใหญ่ (พระพุทธโคดม) ตั้งอยู่บนเนินเขา มองเห็นวิวได้ไกล",
      best: "ตลอดทั้งปี", tip: "แต่งกายสุภาพ และงดส่งเสียงดัง" },
    en: { name: "Big Buddha Temple (Wat Phra Yai)", area: "Bo Phut, Ko Samui, Surat Thani",
      desc: "One of Koh Samui's most important temples, with a large Buddha statue on high ground overlooking a wide view.",
      best: "All year round", tip: "Dress politely and keep your voice down." },
  },
  {
    id: 8, cats: ["temple"], img: "img/p08.jpg",
    map: "Wat Plai Laem, Koh Samui",
    th: { name: "วัดปลายแหลม", area: "ต.บ่อผุด อ.เกาะสมุย จ.สุราษฎร์ธานี",
      desc: "วัดเก่าแก่ริมทะเล บรรยากาศสงบ ร่มรื่น มีเจดีย์และพระอุโบสถที่สวยงาม",
      best: "ตลอดทั้งปี", tip: "แวะทำบุญและชมวิวทะเล บรรยากาศดีมาก" },
    en: { name: "Wat Plai Laem", area: "Bo Phut, Ko Samui, Surat Thani",
      desc: "An old seaside temple with a calm, shady atmosphere and a beautiful pagoda and ordination hall.",
      best: "All year round", tip: "Make merit and enjoy the sea view. The atmosphere is lovely." },
  },
  {
    id: 9, cats: ["view"], img: "img/p09.jpg",
    map: "Lad Koh Viewpoint, Koh Samui",
    th: { name: "จุดชมวิวลาดเกาะ", area: "ต.มะเร็ต อ.เกาะสมุย จ.สุราษฎร์ธานี",
      desc: "จุดชมวิวสูงสุดของเกาะสมุย มองเห็นวิว 360 องศา ทั้งเกาะและทะเลสวยงาม",
      best: "เช้า – เย็น", tip: "มาช่วงเย็นชมพระอาทิตย์ตก อากาศดีมาก" },
    en: { name: "Lad Koh Viewpoint", area: "Maret, Ko Samui, Surat Thani",
      desc: "A high viewpoint with sweeping views over the island and the sea.",
      best: "Morning – evening", tip: "Come in the evening for the sunset. The weather is lovely." },
  },
  {
    id: 10, cats: ["temple"], img: "img/p10.jpg", pos: "50% 22%",
    map: "Guan Yu Shrine, Koh Samui",
    th: { name: "ศาลเจ้าพ่อกวนอู", area: "ต.บ่อผุด อ.เกาะสมุย จ.สุราษฎร์ธานี",
      desc: "ศาลเจ้าศักดิ์สิทธิ์ของชาวสมุยและนักท่องเที่ยว นิยมมาไหว้ขอพรเรื่องโชคลาภและความปลอดภัย",
      best: "ตลอดทั้งปี", tip: "แต่งกายสุภาพ และรักษาความสะอาด" },
    en: { name: "Guan Yu Shrine", area: "Bo Phut, Ko Samui, Surat Thani",
      desc: "A sacred shrine where locals and visitors come to pray for good fortune and safety.",
      best: "All year round", tip: "Dress politely and help keep the shrine clean." },
  },
  {
    id: 11, cats: ["island"], img: "img/p11.jpg",
    map: "Koh Tan, Koh Samui",
    th: { name: "เกาะแตน", area: "ต.บ่อผุด อ.เกาะสมุย จ.สุราษฎร์ธานี",
      desc: "เกาะเล็กใกล้สมุย น้ำทะเลใส หาดทรายขาว เหมาะสำหรับทำกิจกรรมทางน้ำและพักผ่อน",
      best: "พฤศจิกายน – เมษายน", tip: "เตรียมครีมกันแดดและอุปกรณ์ดำน้ำ" },
    en: { name: "Koh Tan", area: "Bo Phut, Ko Samui, Surat Thani",
      desc: "A small island near Samui with clear water and white sand, great for water activities and relaxing.",
      best: "November – April", tip: "Bring sunscreen and snorkeling gear." },
  },
  {
    id: 12, cats: ["island"], img: "img/p12.jpg", credit: { by: "DITSAKUL", license: "" },
    map: "Mu Ko Ang Thong National Marine Park",
    th: { name: "อุทยานแห่งชาติหมู่เกาะอ่างทอง", area: "ต.เกาะพะงันใกล้เกาะสมุย จ.สุราษฎร์ธานี",
      desc: "หมู่เกาะที่สวยงาม มีเกาะน้อยใหญ่ถึง 42 เกาะ ธรรมชาติอุดมสมบูรณ์ เหมาะสำหรับดำน้ำ พายเรือคายัค และเดินชมวิว",
      best: "พฤศจิกายน – เมษายน", tip: "เช็คสภาพอากาศก่อนเดินทาง เตรียมน้ำและของใช้จำเป็น" },
    en: { name: "Mu Ko Ang Thong National Park", area: "Near Ko Samui, Surat Thani",
      desc: "A stunning archipelago of 42 islands with rich nature, perfect for snorkeling, kayaking and hiking to viewpoints.",
      best: "November – April", tip: "Check the weather before you go, and bring water and essentials." },
  },
];

// แผนที่ภูมิประเทศจริง (img/map-terrain.webp) ทำจากข้อมูลความสูง Copernicus DEM GLO-30
// MAP_BOUNDS = ขอบภาพเป็นองศา (ตะวันตก ตะวันออก ใต้ เหนือ)
// MAP_PINS = พิกัดจริง [ละติจูด, ลองจิจูด] · nudge = เลื่อนหัวหมุด (px) เมื่อหมุดอยู่ใกล้กันเกินไป
// ที่ไม่มีใน MAP_PINS (อ่างทอง) อยู่นอกภาพ จะแสดงเป็นป้ายลูกศรที่ขอบซ้ายแทน
const MAP_BOUNDS = { w: 99.89, e: 100.11, s: 9.34, n: 9.61 };
const MAP_PINS = {
  1: [9.5300, 100.0620],
  2: [9.5610, 100.0270],
  3: [9.5698, 100.0000],
  4: [9.5721, 100.0823, { nudge: [13, 3] }],
  5: [9.4655, 99.9841],
  6: [9.4519, 100.0395],
  7: [9.5706, 100.0605, { nudge: [-22, -4] }],
  8: [9.5714, 100.0666, { nudge: [-1, -22] }],
  9: [9.4988, 100.0599],
  10: [9.4454, 100.0244, { nudge: [-14, 4] }],
  11: [9.3711, 99.9443],
};
const MAP_OFFMAP = { 12: { top: 12, km: 30 } }; // top = ระยะจากขอบบน (px)

// กิจกรรมแนะนำ (ฉบับร่าง รอเพื่อนยืนยันข้อมูลและรูป)
const ACTIVITIES = [
  { id: "a1", icon: "🤿", img: "img/a1.jpg", map: "Ang Thong National Marine Park",
    th: { name: "ดำน้ำตื้นและพายเรือคายัค หมู่เกาะอ่างทอง", short: "ทริปเรือเที่ยวเกาะ 1 วัน",
      desc: "นั่งเรือออกไปเที่ยวหมู่เกาะอ่างทอง ดำน้ำตื้นดูปลา พายเรือคายัคลอดถ้ำและอ่าว และเดินขึ้นจุดชมวิวบนเกาะ", tip: "จองทัวร์ล่วงหน้า 1 วัน พกครีมกันแดดและชุดว่ายน้ำ" },
    en: { name: "Snorkel & Kayak at Ang Thong", short: "Full-day island boat trip",
      desc: "Take a boat to the Ang Thong islands to snorkel with fish, kayak around caves and bays, and hike up to an island viewpoint.", tip: "Book a day ahead and bring sunscreen and swimwear." } },
  { id: "a2", icon: "🏮", img: "img/a2.jpg", map: "Fisherman's Village Bophut Koh Samui",
    th: { name: "เดินถนนคนเดินหมู่บ้านชาวประมงบ่อผุด", short: "ช้อป ชิม เดินเล่นยามเย็น",
      desc: "ถนนเลียบทะเลที่มีอาคารไม้เก่า ร้านของฝาก ร้านอาหาร และของกินริมทาง บรรยากาศคึกคักช่วงเย็น", tip: "ไปช่วงเย็นจะคึกคักที่สุด (วันที่มีถนนคนเดินรอยืนยัน)" },
    en: { name: "Fisherman's Village Walking Street", short: "Shop, eat and stroll at dusk",
      desc: "A seaside street of old wooden shophouses, souvenir stores, restaurants and street food, lively in the evening.", tip: "Go in the evening for the best atmosphere (market days to be confirmed)." } },
  { id: "a3", icon: "🥾", img: "img/a3.jpg", map: "Na Muang Waterfall Koh Samui",
    th: { name: "เดินป่าเล่นน้ำตกหน้าเมือง", short: "ธรรมชาติเย็นสบาย",
      desc: "เดินทางสั้นๆ ผ่านป่าเขียวขจีไปเล่นน้ำที่น้ำตกหน้าเมือง เหมาะกับคนชอบธรรมชาติ", tip: "ใส่รองเท้าที่เกาะพื้นดี หินอาจลื่น" },
    en: { name: "Na Mueang Waterfall Hike", short: "Cool, green nature",
      desc: "A short walk through lush forest to swim at Na Mueang Waterfall, great for nature lovers.", tip: "Wear shoes with good grip; the rocks can be slippery." } },
  { id: "a4", icon: "🍲", img: "img/a4.jpg", map: "Thai cooking class Koh Samui",
    th: { name: "เรียนทำอาหารไทย", short: "ทำเองกินเอง",
      desc: "เรียนทำอาหารไทยยอดนิยม เช่น ต้มยำ ผัดไทย แกงเขียวหวาน พร้อมเลือกวัตถุดิบสดๆ", tip: "หลายที่มีรอบเช้าและบ่าย ควรจองล่วงหน้า" },
    en: { name: "Thai Cooking Class", short: "Cook it, eat it",
      desc: "Learn to cook popular Thai dishes such as tom yum, pad thai and green curry using fresh ingredients.", tip: "Many schools run morning and afternoon classes; book ahead." } },
  { id: "a5", icon: "🥊", img: "img/a5.jpg", map: "Muay Thai stadium Koh Samui",
    th: { name: "ชมมวยไทย", short: "มันส์สุดยามค่ำ",
      desc: "ชมการชกมวยไทยของจริงที่สนามมวยบนเกาะ หรือลองเรียนมวยไทยเบื้องต้นกับครูมวย", tip: "ดูตารางรอบชกก่อนไป" },
    en: { name: "Watch Muay Thai", short: "Thrilling nights",
      desc: "Watch live Muay Thai fights at a stadium on the island, or try a beginner class with a trainer.", tip: "Check the fight schedule before you go." } },
  { id: "a6", icon: "💆", img: "img/a6.jpg", map: "Thai massage spa Koh Samui",
    th: { name: "สปาและนวดแผนไทย", short: "ผ่อนคลายหลังเที่ยว",
      desc: "พักผ่อนด้วยการนวดแผนไทยหรือสปาสมุนไพร หลังเที่ยวมาทั้งวัน", tip: "เลือกร้านที่มีใบรับรองหมอนวด" },
    en: { name: "Spa & Thai Massage", short: "Unwind after a day out",
      desc: "Relax with a traditional Thai massage or herbal spa after a full day of sightseeing.", tip: "Choose a shop with certified therapists." } },
];
