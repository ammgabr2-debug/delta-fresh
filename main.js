document.addEventListener("DOMContentLoaded", () => {
  const translations = {
    ar: {
      nav: ["الرئيسية", "منتجاتنا", "فريق العمل", "تواصل معنا"],
      heroTitle: "دلتا فريش — محاصيل مصرية بجودة تصديرية",
      heroText: "نصدر الفاكهة والخضروات الطازجة من مزارعنا مباشرةً إلى أسواق العالم، مع التزام كامل بمعايير الجودة وسلامة الغذاء.",
      cta: ["منتجاتنا", "تواصل معنا"],
      infoTitle: "معلومات عنا",
      aboutText: `شركة دلتا فريش لتصدير المحاصيل الزراعية، التي تأسست عام 2000، هي شركة مصرية رائدة متخصصة في تصدير المنتجات الزراعية عالية الجودة. بفضل خبرتها التي تمتد لأكثر من عقدين، رسّخت دلتا فريش سمعة طيبة في توفير منتجات طازجة ممتازة للأسواق العالمية، وخاصةً دول الاتحاد الأوروبي ودول العالم. تركز الشركة على تصدير الحمضيات، وخاصة البرتقال، بالإضافة إلى محاصيل رئيسية أخرى كالفواكه والخضراوات المتنوعة. تلتزم دلتا فريش بمعايير صارمة لمراقبة الجودة، لضمان مطابقة جميع منتجاتها للمتطلبات الدولية وتوقعات العملاء. انطلاقًا من التزامها بالتميز والموثوقية ورضا العملاء، أقامت دلتا فريش علاقات طويلة الأمد مع المزارعين والموردين والعملاء في جميع أنحاء العالم. تُمكّنها خبرتها في مجال الخدمات اللوجستية وإدارة سلسلة التوريد من توفير خدمة توصيل فعّالة وفي الوقت المناسب للمنتجات الطازجة لعملائها. تواصل دلتا فريش نموها وتوسع عملياتها، محافظةً على مكانتها كمصدر موثوق للمنتجات الزراعية من مصر إلى العالم.`,
      productsTitle: "المنتجات الرئيسية",
      teamTitle: "فريق القيادة",
      contactTitle: "تواصل معنا",
      contactInfo: [
        "📍 334 شارع فيصل - عمارة التميمي - فيصل",
        "📧 deltafresh7@gmail.com"
      ],
      placeholders: ["الاسم", "البريد الإلكتروني", "رسالتك"],
      sendBtn: "إرسال",
      products: [
        {title: "مانجو", desc: "مانجو مصري بطعم مميز"},
        {title: "رمان", desc: "رمان غني بالقيمة الغذائية"},
        {title: "برتقال", desc: "برتقال غني بفيتامين C"},
        {title: "خيار", desc: "يحتوي على ٩٥٪ ماء"},
        {title: "خس", desc: "مقطوف يوميًا"},
        {title: "فراولة", desc: "نكهة طبيعية!"}
      ],
      team: [
        {name: "هشام موسى", role: "مقاولات خارجية"},
        {name: "محمد نبيل", role: "مدير تنفيذي"},
        {name: "أيمن سعيد", role: "اخصائى تسويق"}
      ]
    },
    en: {
      nav: ["Home", "Products", "Our Team", "Contact Us"],
      heroTitle: "Delta Fresh — Egyptian Crops with Export Quality",
      heroText: "We export fresh fruits and vegetables directly from our farms to global markets, fully committed to quality and food safety standards.",
      cta: ["Our Products", "Contact Us"],
      infoTitle: "About Us",
      aboutText: `Delta Fresh for Agricultural Crops Export, established in 2000, is a leading Egyptian company specializing in the export of high-quality agricultural products. With over two decades of experience, Delta Fresh has built a strong reputation for delivering premium fresh produce to international markets, particularly to the European Union and countries worldwide.

The company focuses on exporting citrus fruits, especially oranges, and other key crops like various fruits and vegetables. Delta Fresh adheres to strict quality control standards, ensuring that all products meet international requirements and customer expectations.

With a commitment to excellence, reliability, and customer satisfaction, Delta Fresh has established long-term relationships with farmers, suppliers, and clients globally. The company's expertise in logistics and supply chain management enables it to provide efficient and timely delivery of fresh produce to its customers.

Delta Fresh continues to grow and expand its operations, maintaining its position as a trusted exporter of agricultural products from Egypt to the world.`,
      productsTitle: "Main Products",
      teamTitle: "Leadership Team",
      contactTitle: "Get in Touch",
      contactInfo: [
        "📍 334 Faisal Street - Tamimi Building - Faisal",
        "📧 deltafresh7@gmail.com"
      ],
      placeholders: ["Name", "Email", "Your Message"],
      sendBtn: "Send",
      products: [
        {title: "Mango", desc: "Egyptian mango with unique taste"},
        {title: "Pomegranate", desc: "Rich in nutritional value"},
        {title: "Orange", desc: "High in Vitamin C"},
        {title: "Cucumber", desc: "Contains 95% water"},
        {title: "Lettuce", desc: "Freshly harvested daily"},
        {title: "Strawberry", desc: "Natural flavor!"}
      ],
      team: [
        {name: "Hesham Mousa", role: "External Contractor"},
        {name: "Mohamed Nabil", role: "CEO"},
        {name: "Ayman Saeed", role: "Marketing Specialist"}
      ]
    }
  };

  let currentLang = "ar";
  const langBtn = document.querySelector(".lang-btn");

  langBtn.addEventListener("click", () => {
    currentLang = currentLang === "ar" ? "en" : "ar";
    updateLanguage(currentLang);
    langBtn.textContent = currentLang === "ar" ? "EN 🌍" : "AR 🌍";
  });

  function updateLanguage(lang) {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("nav a").forEach((el, i) => {
      el.textContent = translations[lang].nav[i];
    });

    document.querySelector(".hero h1").textContent = translations[lang].heroTitle;
    document.querySelector(".hero p").textContent = translations[lang].heroText;
    document.querySelectorAll(".cta a").forEach((el, i) => {
      el.textContent = translations[lang].cta[i];
    });

    document.querySelector(".info-boxes h3").textContent = translations[lang].infoTitle;
    document.querySelector(".info-boxes p").textContent = translations[lang].aboutText;

    document.querySelector(".products h2").textContent = translations[lang].productsTitle;
    document.querySelectorAll(".product").forEach((el, i) => {
      el.querySelector("h3").textContent = translations[lang].products[i].title;
      el.querySelector("p").textContent = translations[lang].products[i].desc;
    });

    document.querySelector(".team h2").textContent = translations[lang].teamTitle;
    document.querySelectorAll(".team .member").forEach((el, i) => {
      el.querySelector("h3").textContent = translations[lang].team[i].name;
      el.querySelector("p").textContent = translations[lang].team[i].role;
    });

    document.querySelector(".contact h2").textContent = translations[lang].contactTitle;
    document.querySelectorAll(".contact-info p").forEach((el, i) => {
      el.textContent = translations[lang].contactInfo[i];
    });

    document.querySelector("form input[type=text]").placeholder = translations[lang].placeholders[0];
    document.querySelector("form input[type=email]").placeholder = translations[lang].placeholders[1];
    document.querySelector("form textarea").placeholder = translations[lang].placeholders[2];
    document.querySelector("form button").textContent = translations[lang].sendBtn;
  }
});
