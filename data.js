// برای افزودن خبر جدید، یک آبجکت به این آرایه اضافه کن.
// id باید یکتا باشد. category یکی از: politics / science / religion
// برای آپلود عکس از گوشی: عکس را در پوشه images مخزن آپلود کن،
// سپس مسیر را مثل "images/news1.jpg" بنویس.

const ARTICLES = [
  {
    id: 1,
    category: "politics",
    featured: true,
    title: "نشست منطقه‌ای برای همکاری اقتصادی برگزار شد",
    excerpt: "نمایندگان چند کشور در نشستی دو روزه درباره تجارت و امنیت انرژی گفتگو کردند.",
    body: "متن کامل خبر سیاسی اینجا قرار می‌گیرد. می‌توانی چند پاراگراف بنویسی و هر بخش را با Enter جدا کنی.",
    author: "تحریریه سیاسی",
    date: "1404/09/12",
    readTime: "۴ دقیقه",
    image: "https://picsum.photos/seed/politics1/800/500"
  },
  {
    id: 2,
    category: "science",
    featured: true,
    title: "کشف سیاره‌ای شبیه زمین در فاصله ۴۰ سال نوری",
    excerpt: "تلسکوپ فضایی نشانه‌هایی از جو قابل سکونت در این سیاره ثبت کرده است.",
    body: "متن کامل خبر علمی...",
    author: "بخش علمی",
    date: "1404/09/12",
    readTime: "۳ دقیقه",
    image: "https://picsum.photos/seed/science1/800/500"
  },
  {
    id: 3,
    category: "religion",
    featured: true,
    title: "برگزاری همایش بین‌المللی مطالعات دینی",
    excerpt: "پژوهشگران از ۲۰ کشور در این همایش شرکت کردند.",
    body: "متن کامل خبر مذهبی...",
    author: "بخش دین و اندیشه",
    date: "1404/09/11",
    readTime: "۵ دقیقه",
    image: "https://picsum.photos/seed/religion1/800/500"
  },
  {
    id: 4,
    category: "politics",
    featured: false,
    title: "توافق تجاری جدید میان دو کشور همسایه",
    excerpt: "این توافق شامل کاهش تعرفه‌های گمرکی است.",
    body: "متن کامل...",
    author: "تحریریه سیاسی",
    date: "1404/09/11",
    readTime: "۲ دقیقه",
    image: "https://picsum.photos/seed/politics2/800/500"
  },
  {
    id: 5,
    category: "science",
    featured: false,
    title: "پیشرفت در درمان بیماری‌های ژنتیکی با CRISPR",
    excerpt: "نتایج آزمایش بالینی امیدوارکننده گزارش شده است.",
    body: "متن کامل...",
    author: "بخش علمی",
    date: "1404/09/10",
    readTime: "۶ دقیقه",
    image: "https://picsum.photos/seed/science2/800/500"
  },
  {
    id: 6,
    category: "religion",
    featured: false,
    title: "انتشار ترجمه جدید قرآن با ویرایش علمی",
    excerpt: "این ترجمه با همکاری تیمی از زبان‌شناسان و مفسران آماده شده است.",
    body: "متن کامل...",
    author: "بخش دین و اندیشه",
    date: "1404/09/10",
    readTime: "۳ دقیقه",
    image: "https://picsum.photos/seed/religion2/800/500"
  }
];
