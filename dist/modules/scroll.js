// src/modules/scroll.ts
export function initScroll() {
    const header = document.getElementById('main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header === null || header === void 0 ? void 0 : header.classList.add('scrolled');
        }
        else {
            header === null || header === void 0 ? void 0 : header.classList.remove('scrolled');
        }
    });
}
