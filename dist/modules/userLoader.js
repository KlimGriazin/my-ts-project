// src/modules/userLoader.ts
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
export function initUserLoader() {
    const loadBtn = document.getElementById('load-users-btn');
    const userList = document.getElementById('user-list');
    if (loadBtn) {
        loadBtn.addEventListener('click', () => __awaiter(this, void 0, void 0, function* () {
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
                console.error('Помилка:', error);
                userList.innerHTML = '<p style="color:red">Не вдалося завантажити дані</p>';
            }
        }));
    }
}
