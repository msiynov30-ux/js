const counterValue = document.querySelector("#counter-value");
const counterCodeValue = document.querySelector("#counter-code-value");
const incrementButton = document.querySelector("#increment");
const decrementButton = document.querySelector("#decrement");
const resetButton = document.querySelector("#reset-counter");
const copyButton = document.querySelector("#copy-code");
const copyMessage = document.querySelector("#copy-message");
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");

let count = 0;

function renderCount() {
    counterValue.textContent = String(count);
    counterCodeValue.textContent = String(count);
}

incrementButton.addEventListener("click", () => {
    count += 1;
    renderCount();
});

decrementButton.addEventListener("click", () => {
    count -= 1;
    renderCount();
});

resetButton.addEventListener("click", () => {
    count = 0;
    renderCount();
});

copyButton.addEventListener("click", async () => {
    const example = `let count = ${count};\n\nbutton.addEventListener("click", () => {\n    count += 1;\n    output.textContent = count;\n});`;

    try {
        await navigator.clipboard.writeText(example);
        copyMessage.textContent = "Пример скопирован!";
    } catch (error) {
        copyMessage.textContent = "Не удалось скопировать. Проверь разрешение браузера.";
    }
});

menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    siteNav.classList.toggle("is-open", !isExpanded);
});

siteNav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
        menuToggle.setAttribute("aria-expanded", "false");
        siteNav.classList.remove("is-open");
    }
});
