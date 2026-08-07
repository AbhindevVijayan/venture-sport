const button = document.querySelector(".currency-btn");
const menu = document.querySelector(".currency-menu");
const selected = document.getElementById("selectedCurrency");
lucide.createIcons();
button.addEventListener("click", () => {

    menu.classList.toggle("show");

});

document.querySelectorAll(".currency-menu li").forEach(item => {

    item.addEventListener("click", () => {

        selected.textContent = item.dataset.value;

        menu.classList.remove("show");

    });

});

window.addEventListener("click", (e) => {

    if (!e.target.closest(".currency-dropdown")) {

        menu.classList.remove("show");

    }

});


const accountBtn = document.getElementById("accountBtn");
const accountModal = document.getElementById("accountModal");
const closeModal = document.getElementById("closeModal");

accountBtn.addEventListener("click", () => {
    accountModal.classList.add("show");
});

closeModal.addEventListener("click", () => {
    accountModal.classList.remove("show");
});

accountModal.addEventListener("click", (e) => {
    if (e.target === accountModal) {
        accountModal.classList.remove("show");
    }
});


lucide.createIcons();

