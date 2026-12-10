/* ==========================================================================
   PART  —  الملف اللي بتعدّل فيه  /  THIS IS THE ONLY FILE YOU EDIT
   ==========================================================================

   عربي:
   • كل بلوك تحت، من { لحد }, هو ساعة واحدة في الموقع.
   • عشان تغيّر أي حاجة: غيّر الكلام اللي بين علامتين التنصيص "..." بس.
   • سيب علامات التنصيص " والفواصل , والأقواس { } [ ] زي ما هي.
   • بعد ما تخلص، اضغط الزر الأخضر "Commit changes" تحت خالص، والموقع
     بيتحدّث لوحده في خلال دقيقة تقريبًا.
   • الأسماء اللي بتظهر في الموقع إنجليزي، زي ما هي. عدّل الأرقام والكلام
     اللي جوه "..." براحتك.

   English:
   • Each block below, from { to }, is one watch on the site.
   • To change something, change only the text between the "quotes".
   • Leave the quotes " , the commas and the brackets { } [ ] where they are.
   • When you are done press the green "Commit changes" button at the bottom.
     The site updates itself in about a minute.

   مثال سريع / quick example:
       price: "1,250 ج.م",     ← غيّر 1,250 بس، وسيب ج.م
   ========================================================================== */

window.PART = {

  /* ==========================================================================
     الساعات  /  THE WATCHES
     كل ساعة جوه { } لوحدها. أول صورة هي صورة الكارت، والباقي صور زيادة
     بتظهر في صفحة الساعة. الموقع بيعرض ٨ ساعات.
     ========================================================================== */
  watches: [

    /* ------------------------- 1 - PART Model 01 ------------------------- */
    {
      // الاسم اللي بيظهر تحت الصورة / the name under the photo
      name: "PART Model 01",

      // السعر — غيّر الرقم بس وسيب "ج.م" / price — change the number only
      price: "1,250 ج.م",

      // سطر صغير تحت السعر / one short line under the price
      short: "Stainless steel • clear dial details • an everyday design",

      // الفقرة اللي في صفحة الساعة / the paragraph in the detail view
      description: "A balanced piece with quiet details and a metal bracelet that wears comfortably from morning to evening.",

      // المواصفات الأربعة — غيّر اللي بعد النقطتين : بس
      // the four spec lines — change only the text after the colon
      specs: {
        Strap: "Silver stainless steel with a comfortable clasp",
        Dial: "Silver dial with applied details and a balanced bezel",
        Movement: "Precise quartz",
        "Water resistance": "Resistant to everyday splashes"
      },

      // الصور — اكتب أسماء الصور زي ما هي في الريبو بالظبط
      // photos — exact filenames as they are in the repo
      images: [
        "watch-01.webp",
        "watch-01b.webp",
        "watch-01c.webp",
        "watch-01d.webp",
        "watch-01e.webp"
      ]
    },

    /* ------------------------- 2 - PART Model 02 ------------------------- */
    {
      // الاسم اللي بيظهر تحت الصورة / the name under the photo
      name: "PART Model 02",

      // السعر — غيّر الرقم بس وسيب "ج.م" / price — change the number only
      price: "1,300 ج.م",

      // سطر صغير تحت السعر / one short line under the price
      short: "Dark dial • quiet gold accents • clear hands",

      // الفقرة اللي في صفحة الساعة / the paragraph in the detail view
      description: "An elegant contrast between a dark dial and light gold accents that brings the details out clearly.",

      // المواصفات الأربعة — غيّر اللي بعد النقطتين : بس
      specs: {
        Strap: "Solid metal with a secure clasp",
        Dial: "Dark dial with clear markers and hands",
        Movement: "Precise quartz",
        "Water resistance": "Resistant to everyday splashes"
      },

      // الصور / photos
      images: [
        "watch-02.webp",
        "watch-02b.webp",
        "watch-02c.webp"
      ]
    },

    /* ------------------------- 3 - PART Model 03 ------------------------- */
    {
      // الاسم / name
      name: "PART Model 03",

      // السعر — غيّر الرقم بس / price — change the number only
      price: "1,350 ج.م",

      // سطر صغير تحت السعر / one short line under the price
      short: "Modern and quiet • clear glass • steady presence",

      // الفقرة / the paragraph in the detail view
      description: "A modern design without complication, simple and legible, at home with casual and lightly formal looks.",

      // المواصفات / the four spec lines
      specs: {
        Strap: "Comfortable everyday bracelet",
        Dial: "Balanced details and clean glass",
        Movement: "Precise quartz",
        "Water resistance": "Resistant to everyday splashes"
      },

      // الصور / photos
      images: [
        "watch-03.webp",
        "watch-03b.webp"
      ]
    },

    /* ------------------------- 4 - PART Model 04 ------------------------- */
    {
      // الاسم / name
      name: "PART Model 04",

      // السعر — غيّر الرقم بس / price — change the number only
      price: "1,400 ج.م",

      // سطر صغير تحت السعر / one short line under the price
      short: "Classic and balanced • easy to read • made for occasions",

      // الفقرة / the paragraph in the detail view
      description: "A simple classic presence that adds a neat, elegant note to any look.",

      // المواصفات / the four spec lines
      specs: {
        Strap: "Refined bracelet with an adjustable fit",
        Dial: "Clear dial with a quiet finish",
        Movement: "Precise quartz",
        "Water resistance": "Resistant to everyday splashes"
      },

      // الصور / photos
      images: [
        "watch-04.webp",
        "watch-04b.webp",
        "watch-04c.webp"
      ],

      // سيبها true للصور اللي متصوّرة على خلفية سادة / true softens the
      // edges of a photo shot on a plain background
      fade: true
    },

    /* ------------------------- 5 - PART Model 05 ------------------------- */
    {
      // الاسم / name
      name: "PART Model 05",

      // السعر — غيّر الرقم بس / price — change the number only
      price: "1,450 ج.م",

      // سطر صغير تحت السعر / one short line under the price
      short: "Fine details • balanced case • comfortable every day",

      // الفقرة / the paragraph in the detail view
      description: "A piece that pairs clean lines with a solid case for comfort through the day.",

      // المواصفات / the four spec lines
      specs: {
        Strap: "Sturdy bracelet, comfortable on the wrist",
        Dial: "Clear dial details and a balanced bezel",
        Movement: "Precise quartz",
        "Water resistance": "Resistant to everyday splashes"
      },

      // الصور / photos
      images: [
        "watch-05.webp",
        "watch-05b.webp"
      ]
    },

    /* ------------------------- 6 - PART Model 06 ------------------------- */
    {
      // الاسم / name
      name: "PART Model 06",

      // السعر — غيّر الرقم بس / price — change the number only
      price: "1,500 ج.م",

      // سطر صغير تحت السعر / one short line under the price
      short: "Elegant dark look • bold hands • clear presence",

      // الفقرة / the paragraph in the detail view
      description: "A considered balance of colour and detail that gives the watch an elegant look for evenings out.",

      // المواصفات / the four spec lines
      specs: {
        Strap: "Refined bracelet with a comfortable clasp",
        Dial: "Dark dial with comfortable contrast",
        Movement: "Precise quartz",
        "Water resistance": "Resistant to everyday splashes"
      },

      // الصور / photos
      images: [
        "watch-06.webp",
        "watch-06b.webp",
        "watch-06c.webp",
        "watch-06d.webp"
      ]
    },

    /* ------------------------- 7 - PART Model 07 ------------------------- */
    {
      // الاسم / name
      name: "PART Model 07",

      // السعر — غيّر الرقم بس / price — change the number only
      price: "1,550 ج.م",

      // سطر صغير تحت السعر / one short line under the price
      short: "Simple modern design • light on the wrist • practical",

      // الفقرة / the paragraph in the detail view
      description: "A good choice for anyone who prefers practical simplicity, with clear details that are easy to style.",

      // المواصفات / the four spec lines
      specs: {
        Strap: "Practical bracelet with balanced weight",
        Dial: "Clean dial with clear hands",
        Movement: "Precise quartz",
        "Water resistance": "Resistant to everyday splashes"
      },

      // الصور / photos
      images: [
        "watch-07.webp",
        "watch-07b.webp",
        "watch-07c.webp"
      ]
    },

    /* ------------------------- 8 - PART Model 08 ------------------------- */
    {
      // الاسم / name
      name: "PART Model 08",

      // السعر — غيّر الرقم بس / price — change the number only
      price: "1,600 ج.م",

      // سطر صغير تحت السعر / one short line under the price
      short: "Quiet luxury • precise finish • a special choice",

      // الفقرة / the paragraph in the detail view
      description: "A distinctive piece from the PART selection, with balanced details that suit gifts and special occasions.",

      // المواصفات / the four spec lines
      specs: {
        Strap: "Carefully finished bracelet, comfortable fit",
        Dial: "Balanced details and an elegant bezel",
        Movement: "Precise quartz",
        "Water resistance": "Resistant to everyday splashes"
      },

      // الصور / photos
      images: [
        "watch-08.webp"
      ]
    }

  ],

  /* ==========================================================================
     إعدادات الموقع  /  SITE SETTINGS
     مش لازم تلمسها إلا لو عايز تغيّر اللينكات.
     You do not need to touch this unless you want to change the links.
     ========================================================================== */
  site: {

    // لينك الانستجرام / Instagram link
    instagram: "https://instagram.com/part.watches",

    // لينك الواتساب / WhatsApp link
    whatsapp: "https://wa.me/201092102116",

    // الرسالة اللي بتتكتب لوحدها لما حد يضغط واتساب
    // the message that is filled in when someone taps WhatsApp
    whatsappMessage: "السلام عليكم PART، محتاج استفسار بخصوص الساعات المتاحة",

    // إيميل — سيبه فاضي لو مش عايزه يظهر / email — leave empty to hide it
    email: "",

    // اللوجو وصور/فيديو الهيدر — سيبهم زي ما هم
    // logo and header video — leave these as they are
    logo: "logo-1x.webp",
    logo2x: "logo-2x.webp",
    logo3x: "logo-3x.webp",
    heroVideo: {
      wide:     { mp4: "hero-wide.mp4",     webm: "hero-wide.webm",     poster: "hero-wide-poster.webp" },
      portrait: { mp4: "hero-portrait.mp4", webm: "hero-portrait.webm", poster: "hero-portrait-poster.webp" }
    }
  }
};
