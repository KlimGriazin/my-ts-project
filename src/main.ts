// src/main.ts

// Імпортуємо функції з модулів (обов'язково додаємо .js в кінці для браузера)
import { initScroll } from './modules/scroll.js';
import { initModal } from './modules/modal.js';
import { initUserLoader } from './modules/userLoader.js';

// Функція ініціалізації всього додатка
function initApp(): void {
    console.log('App initialization...');
    
    initScroll();
    initModal();
    initUserLoader();
}

// Запускаємо, коли DOM завантажено
document.addEventListener('DOMContentLoaded', initApp);