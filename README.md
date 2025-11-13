# BT Design Group - موقع إلكتروني احترافي

<div align="center">
  <img src="client/public/logo-new.jpg" alt="BT Design Logo" width="200"/>
  
  <h3>بيتي للتصميم | BT Design Group</h3>
  <p><strong>مهندسون متخصصون يحققون أحلامك ويوفرون أموالك</strong></p>
  
  [![Live Demo](https://img.shields.io/badge/demo-online-green.svg)](https://3000-ijlsm87psvcoyie97sbf7-1393f8f3.manus-asia.computer)
  [![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
</div>

---

## 📋 نظرة عامة

موقع إلكتروني احترافي لشركة BT Design Group المتخصصة في:
- 🏗️ التصميم الإنشائي والمعماري
- 💻 مشاريع BIM متكاملة
- 📐 الرسومات التنفيذية (Shop Drawing)
- 📊 حصر الكميات والتسعير
- 🎨 الديكور الداخلي والخارجي

## ✨ المميزات

- 🎨 تصميم عصري واحترافي
- 📱 متجاوب مع جميع الأجهزة (Responsive)
- 🌐 دعم كامل للغة العربية والإنجليزية
- ⚡ أداء عالي وسريع
- 🎯 تجربة مستخدم ممتازة (UX)
- 🔧 سهل التخصيص والتعديل

## 🛠️ التقنيات المستخدمة

- **React 19** - مكتبة JavaScript للواجهة
- **Vite** - أداة بناء سريعة
- **Tailwind CSS 4** - إطار عمل CSS
- **TypeScript** - لغة برمجة مع دعم الأنواع
- **Wouter** - مكتبة التوجيه
- **Lucide React** - مكتبة الأيقونات

## 🚀 البدء السريع

### المتطلبات
- Node.js 18 أو أحدث
- pnpm أو npm

### التثبيت

```bash
# استنساخ المستودع
git clone https://github.com/YOUR_USERNAME/bt-design-group.git
cd bt-design-group

# تثبيت الحزم
pnpm install
# أو
npm install

# تشغيل الموقع محلياً
pnpm dev
# أو
npm run dev
```

الموقع سيعمل على: `http://localhost:3000`

### البناء للإنتاج

```bash
pnpm build
# أو
npm run build
```

الملفات الجاهزة ستكون في: `client/dist/`

## 📁 هيكل المشروع

```
bt-design-group/
├── client/
│   ├── public/              # الملفات الثابتة
│   │   ├── logo-new.jpg     # شعار الشركة
│   │   ├── bim-structure.jpg
│   │   ├── structural-bim.jpg
│   │   └── ...
│   ├── src/
│   │   ├── pages/           # صفحات الموقع
│   │   │   └── Home.tsx     # الصفحة الرئيسية
│   │   ├── components/      # المكونات القابلة لإعادة الاستخدام
│   │   ├── contexts/        # React Contexts
│   │   ├── hooks/           # Custom Hooks
│   │   ├── lib/             # المساعدات والأدوات
│   │   ├── App.tsx          # المكون الرئيسي
│   │   ├── main.tsx         # نقطة الدخول
│   │   ├── index.css        # الأنماط العامة
│   │   └── const.ts         # الثوابت
│   └── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.ts
└── README.md
```

## 🎨 التخصيص

### تغيير الشعار
استبدل ملف `client/public/logo-new.jpg` بشعارك، أو عدّل:
```typescript
// client/src/const.ts
export const APP_LOGO = "/logo-new.jpg";
```

### تغيير الألوان
عدّل ملف `client/src/index.css`:
```css
:root {
  --primary: oklch(0.6 0.25 210);    /* الأزرق الأساسي */
  --accent: oklch(0.65 0.20 35);     /* البرتقالي */
  --secondary: oklch(0.25 0.03 240); /* الأزرق الداكن */
}
```

### تغيير المحتوى
عدّل ملف `client/src/pages/Home.tsx`

## 🌐 النشر

### Vercel (موصى به)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
pnpm build
# ارفع مجلد client/dist/ على Netlify
```

### GitHub Pages
```bash
pnpm build
# استخدم GitHub Actions للنشر التلقائي
```

## 📞 معلومات الاتصال

- **البريد الإلكتروني:** bt.des.gro@gmail.com
- **الهاتف:** +20 / 1080080770
- **LinkedIn:** [bt-des-gro](https://www.linkedin.com/in/bt-des-gro)
- **الموقع:** متاح لدول الخليج

## 📄 الترخيص

هذا المشروع مرخص تحت [MIT License](LICENSE)

## 🤝 المساهمة

المساهمات مرحب بها! لا تتردد في فتح Issue أو Pull Request.

---

<div align="center">
  <p>صُنع بـ ❤️ بواسطة BT Design Group</p>
  <p><strong>Ready to Work | جاهز للعمل</strong></p>
</div>
