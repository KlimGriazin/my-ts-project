// src/modules/modal.ts

export function initModal(): void {
    const modal = document.getElementById('my-modal') as HTMLElement;
    const btnOpenModal = document.getElementById('modal-btn') as HTMLElement;
    const spanClose = document.getElementsByClassName('close')[0] as HTMLElement;

    if (btnOpenModal) {
        btnOpenModal.addEventListener('click', (): void => {
            modal.style.display = 'block';
        });
    }

    if (spanClose) {
        spanClose.addEventListener('click', (): void => {
            modal.style.display = 'none';
        });
    }

    window.addEventListener('click', (event: MouseEvent): void => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
}