# متجري — متجر إلكتروني عربي بسيط

«متجري» موقع متجر إلكتروني عربي (RTL) لبيع منتجات مختارة: الزائر بيتصفح المنتجات، يضيف اللي يعجبه للسلة، ويملى بيانات الطلب، فيوصل الطلب مباشرة إلى جدول Google Sheets عشان صاحب المتجر يراجعه ويتواصل مع العميل لتأكيده.

## المشكلة اللي بيحلها

أصحاب المتاجر الصغيرة محتاجين طريقة بسيطة لعرض منتجاتهم واستقبال الطلبات من غير منصات معقدة أو اشتراكات. متجري بيحل ده بموقع ثابت خفيف: كتالوج منتجات جاهز، سلة شراء، حساب تلقائي للشحن حسب المحافظة، وكل الطلبات بتتجمع في شيت واحد منظم.

## المميزات

- شبكة منتجات بتتعرض تلقائيًا من بيانات الكتالوج في ملفات JavaScript (`products-data.js` و`new-product.js`) — حاليًا 9 منتجات بصور وأسعار بالجنيه المصري ووصف ومميزات لكل منتج.
- صفحة تفاصيل منفصلة لكل منتج (`product.html`) فيها الوصف الكامل ومميزات المنتج.
- سلة مشتريات جانبية بتتحفظ في متصفح الزائر (`localStorage`)، مع تعديل الكميات وحذف المنتجات وحساب الإجمالي لحظيًا.
- نموذج إتمام طلب كامل: الاسم ورقم الهاتف والمحافظة والمدينة والعنوان بالتفصيل، مع قوائم مدن مرتبطة بكل محافظة.
- حساب تلقائي لتكلفة الشحن حسب المحافظة (ثلاث شرائح أسعار) وإظهار الإجمالي الكلي قبل إرسال الطلب.
- إرسال الطلبات إلى Google Sheets عن طريق Google Apps Script Web App (الكود وخطوات النشر في `google-apps-script.gs`)، فتوصل كل الطلبات في شيت واحد بصف عناوين جاهز.
- موقع ثابت بالكامل (HTML + CSS + JavaScript) بخط Cairo وواجهة عربية RTL، من غير أي مكتبات أو سيرفر خاص.

## التشغيل

افتح `index.html` في المتصفح أو انشر المجلد على أي استضافة ثابتة. لاستقبال الطلبات فعليًا: انشر كود `google-apps-script.gs` كـ Web App حسب الخطوات المكتوبة في أول الملف، وحط رابط الـ Web App في متغير `SHEET_WEBHOOK_URL` داخل `script.js`. لتعديل المنتجات أو إضافة منتج جديد، عدّل بيانات الكتالوج في `products-data.js`.

---

# Matgary — A Simple Arabic Online Store

Matgary is an Arabic (RTL) e-commerce storefront for selling selected products: visitors browse the products, add what they like to the cart, and fill in their order details, and the order goes straight to a Google Sheets spreadsheet so the store owner can review it and contact the customer to confirm it.

## Problem it solves

Small store owners need a simple way to showcase their products and receive orders without complex platforms or subscriptions. Matgary solves this with a lightweight static site: a ready product catalog, a shopping cart, automatic shipping calculation by governorate, and all orders collected in one organized sheet.

## Features

- A product grid rendered automatically from catalog data in JavaScript files (`products-data.js` and `new-product.js`) — currently 9 products with images, prices in Egyptian pounds, a description and features for each product.
- A separate detail page for each product (`product.html`) with the full description and product features.
- A slide-in shopping cart saved in the visitor's browser (`localStorage`), with quantity editing, item removal and a live total.
- A complete checkout form: name, phone number, governorate, city and detailed address, with city lists linked to each governorate.
- Automatic shipping cost calculation by governorate (three price tiers), with the grand total shown before the order is submitted.
- Orders sent to Google Sheets through a Google Apps Script Web App (the code and deployment steps are in `google-apps-script.gs`), so all orders land in one sheet with a ready header row.
- A fully static site (HTML + CSS + JavaScript) with the Cairo font and an Arabic RTL interface, with no libraries or dedicated server.

## Running it

Open `index.html` in a browser or deploy the folder to any static host. To actually receive orders: deploy the `google-apps-script.gs` code as a Web App following the steps at the top of that file, and put the Web App URL in the `SHEET_WEBHOOK_URL` variable in `script.js`. To edit products or add a new one, update the catalog data in `products-data.js`.
