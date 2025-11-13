# دليل تثبيت موقع BT Design Group

## متطلبات التشغيل

- Node.js (الإصدار 18 أو أحدث)
- npm أو pnpm

## خطوات التثبيت

### 1. فك الضغط
```bash
tar -xzf bt-design-group-website.tar.gz
cd bt-design-group
```

### 2. تثبيت الحزم
```bash
pnpm install
# أو
npm install
```

### 3. تشغيل الموقع محلياً
```bash
pnpm dev
# أو
npm run dev
```

سيعمل الموقع على: `http://localhost:3000`

### 4. بناء الموقع للإنتاج
```bash
pnpm build
# أو
npm run build
```

الملفات الجاهزة للنشر ستكون في مجلد: `client/dist/`

## رفع الموقع على مستضيف آخر

### Vercel
1. قم بإنشاء حساب على [Vercel](https://vercel.com)
2. قم برفع المشروع:
```bash
npm install -g vercel
vercel
```

### Netlify
1. قم بإنشاء حساب على [Netlify](https://netlify.com)
2. قم ببناء المشروع: `pnpm build`
3. قم برفع مجلد `client/dist/` على Netlify

### استضافة عادية (Shared Hosting)
1. قم ببناء المشروع: `pnpm build`
2. ارفع محتويات مجلد `client/dist/` إلى مجلد `public_html` في الاستضافة
3. تأكد من إعدادات `.htaccess` لدعم React Router

## ملف .htaccess (للاستضافة العادية)

أنشئ ملف `.htaccess` في مجلد `public_html`:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

## هيكل المشروع

```
bt-design-group/
├── client/              # الواجهة الأمامية
│   ├── public/          # الملفات الثابتة (الصور، الشعار)
│   ├── src/
│   │   ├── pages/       # صفحات الموقع
│   │   ├── components/  # المكونات
│   │   └── index.css    # الأنماط
│   └── dist/            # الملفات المبنية (بعد npm run build)
├── package.json
└── README.md
```

## تخصيص الموقع

### تغيير الشعار
- استبدل ملف `/client/public/logo-new.jpg` بشعارك
- أو عدّل `client/src/const.ts` لتغيير مسار الشعار

### تغيير الألوان
- عدّل ملف `client/src/index.css` في قسم `:root`

### تغيير المحتوى
- عدّل ملف `client/src/pages/Home.tsx`

## الدعم الفني

للمساعدة أو الاستفسارات:
- البريد الإلكتروني: bt.des.gro@gmail.com
- الهاتف: +20 / 1080080770

---

**ملاحظة:** هذا الموقع تم تطويره باستخدام React 19 + Vite + Tailwind CSS 4
