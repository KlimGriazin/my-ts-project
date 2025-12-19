"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
const apiUrl = 'https://jsonplaceholder.typicode.com/users';
const headerTitle = 'Завантажені користувачі';
const modal = document.getElementById('my-modal');
const btnOpenModal = document.getElementById('modal-btn');
const spanClose = document.getElementsByClassName('close')[0];
const header = document.getElementById('main-header');
const loadBtn = document.getElementById('load-users-btn');
const userList = document.getElementById('user-list');
if (btnOpenModal) {
    btnOpenModal.addEventListener('click', () => {
        modal.style.display = 'block';
    });
}
if (spanClose) {
    spanClose.addEventListener('click', () => {
        modal.style.display = 'none';
    });
}
window.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    }
    else {
        header.classList.remove('scrolled');
    }
});
loadBtn.addEventListener('click', () => __awaiter(void 0, void 0, void 0, function* () {
    try {
        loadBtn.textContent = 'Завантаження...';
        const response = yield fetch(apiUrl);
        const data = yield response.json();
        userList.innerHTML = '';
        data.forEach((user) => {
            const userCard = document.createElement('div');
            userCard.className = 'user-card';
            userCard.innerHTML = `
                <h3>${user.name}</h3>
                <p><strong>Email:</strong> ${user.email}</p>
                <p><strong>Web:</strong> ${user.website}</p>
            `;
            userList.appendChild(userCard);
        });
        loadBtn.textContent = 'Оновити список';
    }
    catch (error) {
        console.error('Помилка при завантаженні:', error);
        userList.innerHTML = '<p style="color:red">Не вдалося завантажити дані</p>';
    }
}));
console.log('Script loaded successfully');
