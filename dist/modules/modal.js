// src/modules/modal.ts
export function initModal() {
    const modal = document.getElementById('my-modal');
    const btnOpenModal = document.getElementById('modal-btn');
    const spanClose = document.getElementsByClassName('close')[0];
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
}
