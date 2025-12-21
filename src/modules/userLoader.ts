// src/modules/userLoader.ts

// Імпортуємо тип (залежність)
import { UserData } from '../types/index.js'; 

const apiUrl: string = 'https://jsonplaceholder.typicode.com/users';

export function initUserLoader(): void {
    const loadBtn = document.getElementById('load-users-btn') as HTMLElement;
    const userList = document.getElementById('user-list') as HTMLElement;

    if (loadBtn) {
        loadBtn.addEventListener('click', async (): Promise<void> => {
            try {
                loadBtn.textContent = 'Завантаження...';

                const response = await fetch(apiUrl);
                const data: UserData[] = await response.json();

                userList.innerHTML = '';

                data.forEach((user: UserData) => {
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
            } catch (error) {
                console.error('Помилка:', error);
                userList.innerHTML = '<p style="color:red">Не вдалося завантажити дані</p>';
            }
        });
    }
}