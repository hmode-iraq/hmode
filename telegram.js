const BOT_TOKEN = "8424230246:AAFNPjHy-Awx_gSigHUfZOQg8cCbS9ScZeE";
const CHAT_ID = "8309637448";

document.getElementById("orderForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const fullName = document.getElementById("fullName").value;
  const phone = document.getElementById("phone").value;
  const location = document.getElementById("location").value;

  // الحصول على الطلبات المختارة
  const items = Array.from(document.querySelectorAll('input[type="checkbox"]:checked'))
    .map(i => i.value)
    .join("\n");

  const message = `
🍽️ طلب جديد من موقع مطعم الدُرّة الحقول:
👤 الاسم: ${fullName}
📞 الهاتف: ${phone}
📍 الموقع: ${location}
🧾 الطلبات:
${items}
  `;

  const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;
  
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: CHAT_ID,
      text: message,
    }),
  });

  const status = document.getElementById("status");

  if (response.ok) {
    status.innerText = "✅ تم إرسال الطلب بنجاح! سيتم التواصل معك قريبًا.";
    status.style.color = "green";
  } else {
    status.innerText = "❌ حدث خطأ أثناء إرسال الطلب. يرجى المحاولة لاحقًا.";
    status.style.color = "red";
  }
});
