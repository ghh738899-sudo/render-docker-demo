const express = require('express');
const app = express();
const PORT = process.env.PORT || 10000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

let entries = []; // بيانات مؤقتة في الذاكرة للعرض

app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="ar" dir="rtl">
    <head><meta charset="UTF-8"><title>Render Docker Demo</title></head>
    <body style="font-family: Arial; max-width: 600px; margin: 40px auto;">
      <h1>🚀 الموقع يعمل عبر Docker على Render</h1>
      <p>هذا التطبيق تم بناؤه وتشغيله باستخدام Dockerfile.</p>
      <form method="POST" action="/add">
        <input type="text" name="content" placeholder="أدخل قيمة اختبار" required style="padding:8px;font-size:16px;">
        <button type="submit" style="padding:8px 15px;font-size:16px;">إضافة</button>
      </form>
      <ul>
        ${entries.map(e => `<li>${e.content} — ${e.time}</li>`).join('')}
      </ul>
    </body>
    </html>
  `);
});

app.post('/add', (req, res) => {
  if (req.body.content) {
    entries.push({ content: req.body.content, time: new Date().toLocaleString('ar') });
  }
  res.redirect('/');
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});