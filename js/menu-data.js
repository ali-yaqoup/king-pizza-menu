/* غيّر الاسم، الأسعار، والصور من هون — الصفحة بتتحدث لحاله */
function pizzaSizes(s, m, l, xl) {
  return [
    { id: "s", label: "Small", price: s },
    { id: "m", label: "Medium", price: m },
    { id: "l", label: "Large", price: l },
    { id: "xl", label: "XL", price: xl },
  ];
}

const RESTAURANT = {
  name: "كينج بيتزا",
  nameEn: "King Pizza",
  tagline: "بيتزا · ساندويشات · مقبلات",
  phones: [
    { display: "0569 686 229", tel: "0569686229" },
    { display: "0512 045 991", tel: "0512045991" },
  ],
  facebook: "https://www.facebook.com/profile.php?id=61592148176597",
  address: "",
  hours: "يومياً من ٤ العصر حتى ٢ بالليل",
  currency: "₪",
  delivery: true,
  deliveryNote: "التوصيل متوفر",
};

const DESIGNER_WHATSAPP = "972594348757";
const DESIGNER_WHATSAPP_MESSAGE = "";

const CATEGORIES = [
  {
    id: "pizza",
    name: "البيتزا",
    note: "Small · Medium · Large · XL",
  },
  {
    id: "sandwiches",
    name: "الساندويشات",
    note: "الوجبات بدون مشروب",
  },
  { id: "sides", name: "مقبلات" },
];

const ITEMS = [
  {
    category: "pizza",
    name: "بيتزا خضار",
    nameEn: "Veggie",
    desc: "فلفل ملون، زيتون، ذرة، فلفل أخضر، بندورة، موزاريلا",
    veg: true,
    featured: true,
    sizes: pizzaSizes(15, 25, 35, 50),
    image: "images/pizza-veggie.jpg",
  },
  {
    category: "pizza",
    name: "بيتزا مارجريتا",
    nameEn: "Margherita",
    desc: "صلصة بندورة وموزاريلا فقط",
    veg: true,
    featured: true,
    sizes: pizzaSizes(15, 25, 35, 50),
    image: "images/pizza-margherita.jpg",
  },
  {
    category: "pizza",
    name: "بيتزا ببروني",
    nameEn: "Pepperoni",
    desc: "صلصة، موزاريلا، شرائح ببروني",
    popular: true,
    featured: true,
    sizes: pizzaSizes(15, 25, 35, 50),
    image: "images/pizza-pepperoni.jpg",
  },
  {
    category: "pizza",
    name: "بيتزا باربيكيو",
    nameEn: "BBQ",
    desc: "صوص باربيكيو، دجاج، موزاريلا، بدون بصل",
    featured: true,
    sizes: pizzaSizes(20, 30, 40, 55),
    image: "images/pizza-bbq.jpg",
  },
  {
    category: "pizza",
    name: "بيتزا مكسيكي",
    nameEn: "Mexican",
    desc: "صوص باربيكيو، دجاج، فلفل حار",
    spicy: true,
    featured: true,
    sizes: pizzaSizes(20, 30, 40, 55),
    image: "images/pizza-mexican.jpg",
  },
  {
    category: "pizza",
    name: "بيتزا تونا",
    nameEn: "Tuna",
    desc: "تونا، زيتون أسود، موزاريلا",
    featured: true,
    sizes: pizzaSizes(20, 30, 40, 55),
    image: "images/pizza-tuna.jpg",
  },
  {
    category: "pizza",
    name: "بيتزا الفصول الأربعة",
    nameEn: "Four Seasons",
    desc: "أربع أقسام: خضار، دجاج، سلامي، مارجريتا",
    chef: true,
    featured: true,
    sizes: pizzaSizes(20, 30, 40, 55),
    image: "images/pizza-four-seasons.jpg",
  },

  {
    category: "sandwiches",
    name: "كرسبي ساندويش",
    nameEn: "Crispy Sandwich",
    desc: "ساندويش بدون مشروب",
    featured: true,
    price: 18,
    image: "images/crispy-sandwich.jpg?v=fly",
  },
  {
    category: "sandwiches",
    name: "كرسبي وجبة",
    nameEn: "Crispy Meal",
    desc: "وجبة بدون مشروب",
    featured: true,
    popular: true,
    price: 22,
    image: "images/crispy-meal.jpg?v=fly",
  },
  {
    category: "sandwiches",
    name: "برجر دبل وجبة",
    nameEn: "Double Burger Meal",
    desc: "وجبة بدون مشروب",
    featured: true,
    price: 25,
  },
  {
    category: "sandwiches",
    name: "برجر عادي وجبة",
    nameEn: "Classic Burger Meal",
    desc: "وجبة بدون مشروب",
    featured: true,
    price: 20,
  },
  {
    category: "sandwiches",
    name: "نقانق مع جبنة",
    nameEn: "Cheese Hot Dog",
    featured: true,
    price: 10,
    image: "images/hotdog-cheese.jpg",
  },
  {
    category: "sandwiches",
    name: "نقانق",
    nameEn: "Hot Dog",
    featured: true,
    price: 8,
    image: "images/hotdog.jpg",
  },

  {
    category: "sides",
    name: "بوكس كرسبي",
    nameEn: "Crispy Box",
    desc: "بطاطا وفوقها قطع كرسبي وصوص",
    featured: true,
    chef: true,
    price: 15,
    image: "images/crispy-box.jpg",
  },
  {
    category: "sides",
    name: "بطاطا كبير",
    nameEn: "Large Fries",
    featured: true,
    price: 10,
    image: "images/fries-large.jpg",
  },
  {
    category: "sides",
    name: "بطاطا صغير",
    nameEn: "Small Fries",
    featured: true,
    price: 5,
    image: "images/fries-small.jpg",
  },
];
