# PART — موقع الساعات

الموقع: **https://labn123.github.io/part/**

---

## إزاي تعدّل الأسعار والكلام والصور

كل حاجة في ملف واحد اسمه **`content.js`**.

1. اضغط على **`content.js`** من اللستة فوق.
2. اضغط علامة القلم ✏️ (فوق يمين).
3. غيّر اللي انت عايزه. غيّر بس الكلام اللي بين علامتين التنصيص `"..."`،
   وسيب علامات التنصيص والفواصل زي ما هي.
4. انزل تحت خالص واضغط الزر الأخضر **Commit changes**.
5. استنى دقيقة، وبعدين اعمل Refresh للموقع. التعديل بيظهر لوحده.

### تغيير سعر

دوّر على `price:` جوه بلوك الساعة وغيّر الرقم بس:

```
price: "1,250 ج.م",
```

خليها مثلًا:

```
price: "1,300 ج.م",
```

### تغيير الاسم أو الوصف أو المواصفات

في نفس البلوك: `name` هو الاسم، `short` سطر صغير تحت السعر،
`description` الفقرة، و`specs` المواصفات الأربعة.

### إضافة صورة جديدة

1. من صفحة الريبو الرئيسية: **Add file** ← **Upload files**.
2. اختار الصورة من الموبايل، وبعدين **Commit changes**.
3. افتح `content.js` وضيف اسم الصورة زي ما هو بالظبط جوه `images: [ ... ]`.
   أول صورة في اللستة هي اللي بتظهر في الكارت، والباقي بيظهر في صفحة الساعة.
4. **Commit changes** تاني.

أسماء الصور الحالية: `watch-01.webp` لحد `watch-08.webp`، وكل ساعة ليها
صور زيادة بحرف بعد الرقم (`watch-01b.webp`, `watch-01c.webp` ...).

### عايز تشيل صورة؟

امسح سطرها من `images` بس. مش لازم تمسح الملف نفسه.

---

الموقع بيعرض ٨ ساعات. لو عايز تزوّد أكتر، كلّمنا الأول.

## English

Everything on the site (prices, names, descriptions, spec lines and the photo
lists) lives in **`content.js`**. Tap the file, tap the pencil, change only the
text between the `"quotes"`, then press **Commit changes**. The site updates
itself in about a minute.
