
// DAISCO TOP STORE - Main JavaScript

// ظهور العناصر عند النزول
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll(
    ".service-card, .developer-card, .services h2, .developers h2, .contact h2"
).forEach(element => {
    element.classList.add("reveal");
    observer.observe(element);
});

// إضافة تأثير الظهور
const style = document.createElement("style");

style.textContent = `
.reveal {
    opacity: 0;
    transform: translateY(30px);
    transition: all 0.7s ease;
}

.reveal.show {
    opacity: 1;
    transform: translateY(0);
}

.back-top {
    position: fixed;
    bottom: 25px;
    left: 25px;
    width: 48px;
    height: 48px;
    border: none;
    border-radius: 14px;
    background: #ed263f;
    color: white;
    font-size: 22px;
    cursor: pointer;
    display: none;
    z-index: 999;
    box-shadow: 0 0 25px #ed263f55;
}

.back-top:hover {
    transform: translateY(-5px);
}
`;

document.head.appendChild(style);

// زر العودة للأعلى
const topButton = document.createElement("button");

topButton.className = "back-top";
topButton.innerHTML = "↑";
topButton.title = "العودة للأعلى";

document.body.appendChild(topButton);

window.addEventListener("scroll", () => {
    topButton.style.display =
        window.scrollY > 400 ? "block" : "none";
});

topButton.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// نظام طلب الخدمات
const modal = document.createElement("div");

modal.id = "orderModal";

modal.innerHTML = `
<div class="order-box">
    <button class="close-modal" type="button">×</button>

    <h2>طلب خدمة جديدة</h2>
    <p>دايسكو توب ستور</p>

    <form id="orderForm">
        <input
            id="customerName"
            placeholder="اسمك"
            required
        >

        <input
            id="customerService"
            readonly
            placeholder="الخدمة المطلوبة"
        >

        <textarea
            id="customerDetails"
            placeholder="اكتب تفاصيل طلبك..."
            required
        ></textarea>

        <button type="submit">
            نسخ رسالة الطلب
        </button>
    </form>
</div>
`;

document.body.appendChild(modal);

// تصميم نافذة الطلب
const modalStyle = document.createElement("style");

modalStyle.textContent = `
#orderModal {
    display: none;
    position: fixed;
    inset: 0;
    background: #000c;
    backdrop-filter: blur(8px);
    z-index: 1000;
    align-items: center;
    justify-content: center;
    padding: 20px;
}

.order-box {
    width: 100%;
    max-width: 430px;
    padding: 30px;
    background: #171115;
    border: 1px solid #ed263f66;
    border-radius: 20px;
    position: relative;
    animation: appear .3s ease;
}

.order-box h2 {
    color: white;
    margin-bottom: 5px;
}

.order-box p {
    color: #ed5268;
    margin-bottom: 20px;
}

.order-box form {
    display: grid;
    gap: 13px;
}

.order-box input,
.order-box textarea {
    width: 100%;
    padding: 13px;
    background: #090709;
    border: 1px solid #45202b;
    border-radius: 10px;
    color: white;
    font-family: inherit;
    outline: none;
}

.order-box textarea {
    min-height: 110px;
    resize: vertical;
}

.order-box input:focus,
.order-box textarea:focus {
    border-color: #ed263f;
}

.order-box form button {
    padding: 13px;
    border: none;
    border-radius: 10px;
    background: #ed263f;
    color: white;
    font-family: inherit;
    font-weight: bold;
    cursor: pointer;
}

.close-modal {
    position: absolute;
    top: 10px;
    left: 15px;
    background: none;
    border: none;
    color: white;
    font-size: 28px;
    cursor: pointer;
}
`;

document.head.appendChild(modalStyle);

// إضافة أزرار الطلب للخدمات
document.querySelectorAll(".service-card").forEach(card => {

    const title = card.querySelector("h3").textContent;

    const button = document.createElement("button");

    button.textContent = "اطلب الخدمة";

    button.className = "main-button";

    button.style.cssText = `
        display: inline-block;
        border: none;
        color: white;
        cursor: pointer;
        font-family: inherit;
        margin-top: 20px;
    `;

    button.addEventListener("click", () => {
        document.getElementById("customerService").value = title;
        modal.style.display = "flex";
    });

    card.appendChild(button);
});

// إغلاق النافذة
function closeModal() {
    modal.style.display = "none";
}

modal.querySelector(".close-modal")
    .addEventListener("click", closeModal);

modal.addEventListener("click", event => {
    if (event.target === modal) {
        closeModal();
    }
});

// نسخ الطلب
document.getElementById("orderForm")
    .addEventListener("submit", async event => {

        event.preventDefault();

        const name = document.getElementById("customerName").value;
        const service = document.getElementById("customerService").value;
        const details = document.getElementById("customerDetails").value;

        const message = `
طلب جديد - DAISCO TOP STORE

الاسم: ${name}
الخدمة: ${service}

التفاصيل:
${details}
        `.trim();

        try {
            await navigator.clipboard.writeText(message);

            alert("تم نسخ طلبك بنجاح! أرسله لفريق المتجر.");

            closeModal();

            event.target.reset();

        } catch {
            alert("تعذر النسخ. افتح الموقع عبر Live Server وحاول مجدداً.");
        }
    });

console.log("DAISCO TOP STORE is running!");
