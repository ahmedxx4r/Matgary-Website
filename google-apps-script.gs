/**
 * كود ربط طلبات متجر لمسة بجوجل شيتس
 * ---------------------------------
 * خطوات التركيب:
 * 1) افتح Google Sheets واعمل شيت جديد، سمّيه مثلاً "طلبات متجري".
 * 2) من القائمة: Extensions > Apps Script
 * 3) امسح أي كود موجود، والصق الكود ده بالكامل.
 * 4) احفظ (Ctrl+S) وسمّي المشروع أي اسم.
 * 5) من فوق يمين: Deploy > New deployment
 *    - اضغط على أيقونة الترس (⚙️) بجانب "Select type" واختار "Web app"
 *    - Description: أي وصف
 *    - Execute as: Me
 *    - Who has access: Anyone
 *    - اضغط Deploy، وهيطلب منك تسمح بالصلاحيات (Authorize access) — وافق.
 * 6) هياخدلك Web App URL شكله كده:
 *    https://script.google.com/macros/s/XXXXXXXXXXXX/exec
 * 7) انسخ اللينك ده وحطه في script.js مكان:
 *    const SHEET_WEBHOOK_URL = "PASTE_YOUR_WEB_APP_URL_HERE";
 *
 * ملحوظة: لو عدّلت الكود بعدين، لازم تعمل Deploy جديد (New deployment)
 * أو تحدّث الـ deployment الحالي (Manage deployments > Edit > New version).
 */

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    // لو الشيت فاضي، ضيف صف العناوين
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(["التاريخ", "الاسم", "الهاتف", "المحافظة", "المدينة", "العنوان", "الطلب", "إجمالي المنتجات", "تكلفة الشحن", "الإجمالي الكلي"]);
    }

    var data = JSON.parse(e.postData.contents);

    sheet.appendRow([
      new Date(),
      data.name || "",
      data.phone || "",
      data.governorate || "",
      data.city || "",
      data.address || "",
      data.order || "",
      data.productsTotal || "",
      data.shipping || "",
      data.total || ""
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: "ok" }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
