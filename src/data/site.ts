// Facts only from veon/client.json (ids in comments). Nothing invented: no years, no 24/7, no reviews, no hours.

export const SOON = "Розділ у розробці";
export const FORM_SOON = "Онлайн-заявка з'явиться в повній версії сайту";

// company.contacts
export const contacts = {
  main: { label: "(093) 903-78-70", href: "tel:+380939037870" },
  sales: { label: "+38 (063) 404-12-78", href: "tel:+380634041278" },
  office: { label: "(097) 243-53-94", href: "tel:+380972435394" },
  email: { label: "office@rental-power.com.ua", href: "mailto:office@rental-power.com.ua" },
  telegram: "https://t.me/rentalpowerone",
  telegramBot: "https://t.me/RentalPowerStor_Bot",
  viber: "viber://chat?number=%2B380939037870",
  address: "м. Київ, вул. Плодова, 1",
  addressNote: "заїзд з боку вул. Стеценка, 25, орієнтир — заправка WOG",
  map: "https://www.google.com/maps/search/?api=1&query=%D0%9A%D0%B8%D1%97%D0%B2%2C+%D0%B2%D1%83%D0%BB.+%D0%9F%D0%BB%D0%BE%D0%B4%D0%BE%D0%B2%D0%B0%2C+1",
};

export const kpHref =
  "mailto:office@rental-power.com.ua?subject=" +
  encodeURIComponent("Запит комерційної пропозиції: генератор для бізнесу");

// socials (confirmed)
export const socials = [
  { name: "YouTube", href: "https://www.youtube.com/channel/UC6csR3AKno3z4MgPZfj-edQ" },
  { name: "Instagram", href: "https://www.instagram.com/rental.power/" },
  { name: "Facebook", href: "https://www.facebook.com/rentalpowerkiev" },
];

export const nav = [
  { href: "#orenda", label: "Оренда" },
  { href: "#prodazh", label: "Продаж" },
  { href: "#servis", label: "Сервіс" },
  { href: "#umovy", label: "Доставка і оплата" },
  { href: "#kontakty", label: "Контакти" },
];

// C-009
export const brands = [
  "DALGAKIRAN", "Fogo", "Full", "Geko", "GENMAC", "GESAN", "Himoinsa", "OLYMPIAN", "SDMO", "TEKSAN", "TMG Power",
];

// products_services[0]: catalogue range 10–538 kW
export const fleetRange = { min: 10, max: 538 };

// products_services[4–10]
export const services = [
  "Тестування під навантажувальним модулем",
  "Ремонт дизельних генераторів",
  "Ремонт бензинових генераторів",
  "Паливо",
  "Електроаудит",
  "Trade-In",
];

// C-010
export const homeItems = [
  { name: "FOGO F3001iS", kw: "2,3", price: "34 000", img: "fogo" },
  { name: "Full FDK 10000LE3", kw: "6,8", price: "66 000", img: "fdk" },
  { name: "Full FDL16500SC3", kw: "12", price: "200 000", img: "fdl" },
] as const;

export const businessItems = [
  { name: "Full FB 20", kw: "16", price: "470 000", img: "fb20" },
  { name: "TMG Power TMGB-300", kw: "218", price: "1 550 000", img: "tmg" },
] as const;

// delivery_payment (moved here from Umovy.astro unchanged; the big figures above each column are taken from these lines)
export const delivery = {
  figure: "1–3 дні",
  figureNote: "Новою Поштою по Україні",
  items: [
    "Самовивіз у Києві — вул. Плодова, 1",
    "Нова Пошта по Україні — 1–3 дні до відділення для товарів у наявності",
    "Кур'єр компанії — вартість визначає менеджер",
    "На окуповані території не доставляємо",
  ],
};

const paymentItems = [
  "На карту",
  "Безготівковий розрахунок",
  "При отриманні",
  "Онлайн через LiqPay",
  "«Оплата частинами» від ПриватБанку — лише в магазині на Плодовій, 1",
];
export const payment = {
  figure: `${paymentItems.length} способів`,
  figureNote: "від карти до безготівкового розрахунку",
  items: paymentItems,
};
