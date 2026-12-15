"use strict";

const orderForm = document.querySelector(".order-form");
const orderStatus = document.getElementById("order-status");

if (orderForm && orderStatus) {
    orderForm.addEventListener("submit", (event) => {
        event.preventDefault();
        orderStatus.hidden = false;
        orderStatus.textContent = "Це демонстраційна форма. Замовлення не надіслано, введені дані не зберігаються.";
    });
}
