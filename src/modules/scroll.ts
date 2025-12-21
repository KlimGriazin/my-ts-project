// src/modules/scroll.ts

export function initScroll(): void {
    const header = document.getElementById('main-header') as HTMLElement;

    window.addEventListener('scroll', (): void => {
        if (window.scrollY > 50) {
            header?.classList.add('scrolled');
        } else {
            header?.classList.remove('scrolled');
        }
    });
}