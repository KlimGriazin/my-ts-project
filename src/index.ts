// src/index.ts

const welcomeMessage: string = "Привіт, TypeScript!";
const currentYear: number = 2025;
const isLearning: boolean = true;

function showStatus(message: string, year: number, status: boolean): void {
    console.log(message);
    console.log(`Рік: ${year}`);
    if (status) {
        console.log("Статус: Навчання триває...");
    }
}

showStatus(welcomeMessage, currentYear, isLearning);