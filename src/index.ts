
const apiUrl: string = 'https://jsonplaceholder.typicode.com/users';
const headerTitle: string = 'Завантажені користувачі';

const modal = document.getElementById('my-modal') as HTMLElement;
const btnOpenModal = document.getElementById('modal-btn') as HTMLElement;
const spanClose = document.getElementsByClassName('close')[0] as HTMLElement;
const header = document.getElementById('main-header') as HTMLElement;
const loadBtn = document.getElementById('load-users-btn') as HTMLElement;
const userList = document.getElementById('user-list') as HTMLElement;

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

window.addEventListener('click', (event: MouseEvent) => {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

interface UserData {
    id: number;
    name: string;
    email: string;
    website: string;
}

loadBtn.addEventListener('click', async () => {
    try {
        loadBtn.textContent = 'Завантаження...';
        
        const response = await fetch(apiUrl);
        const data: UserData[] = await response.json();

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
    } catch (error) {
        console.error('Помилка при завантаженні:', error);
        userList.innerHTML = '<p style="color:red">Не вдалося завантажити дані</p>';
    }
});

console.log('Script loaded successfully');