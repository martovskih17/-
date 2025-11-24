// === Валидация формы "Заказ продукта или услуги" ===
document.getElementById('productForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('prodName').value.trim();
    const count = document.getElementById('prodCount').value.trim();
    const email = document.getElementById('prodEmail').value.trim();
    const phone = document.getElementById('prodPhone').value.trim();
    const result = document.getElementById('resultMessage');

    // Простая проверка данных
    if (!name || !count || !email || !phone) {
        result.textContent = "⚠️ Пожалуйста, заполните все поля!";
        result.style.color = "red";
        return;
    }

    if (isNaN(count) || count <= 0) {
        result.textContent = "⚠️ Количество должно быть положительным числом!";
        result.style.color = "red";
        return;
    }

    if (!/^\+?\d{10,15}$/.test(phone)) {
        result.textContent = "⚠️ Неверный формат телефона!";
        result.style.color = "red";
        return;
    }

    // Всё корректно
    result.style.color = "green";
    result.textContent = `✅ Заказ принят: ${name}, ${count} шт., ${email}, ${phone}`;
    localStorage.setItem("lastOrder", JSON.stringify({ name, count, email, phone }));
});


// === JS-эффекты ===

// 1️⃣ При клике на кнопку меняем цвет баннера
document.getElementById('colorBtn').addEventListener('click', () => {
    document.querySelector('.banner').style.background = 'linear-gradient(180deg, #ffb347 0%, #ffcc33 100%)';
});

// 2️⃣ При наведении на картинку баннера — плавное увеличение
const bannerImg = document.getElementById('bannerImage');

bannerImg.addEventListener('mouseenter', () => {
    bannerImg.style.transition = 'transform 0.6s ease';
    bannerImg.style.transform = 'scale(1.2)';
});

bannerImg.addEventListener('mouseleave', () => {
    bannerImg.style.transform = 'scale(1)';
});
