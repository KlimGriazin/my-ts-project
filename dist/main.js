"use strict";
const findProduct = (products, id) => {
    return products.find(product => product.id === id);
};
const filterByPrice = (products, maxPrice) => {
    return products.filter(product => product.price <= maxPrice);
};
const addToCart = (cart, product, quantity) => {
    const existingItemIndex = cart.findIndex(item => item.product.id === product.id);
    if (existingItemIndex > -1) {
        const newCart = [...cart];
        newCart[existingItemIndex].quantity += quantity;
        return newCart;
    }
    else {
        return [...cart, { product, quantity }];
    }
};
const calculateTotal = (cart) => {
    return cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);
};
const electronics = [
    { id: 1, name: "Ноутбук Dell", price: 25000, category: 'electronics', warrantyPeriod: 24, brand: "Dell" },
    { id: 2, name: "Смартфон Samsung", price: 15000, category: 'electronics', warrantyPeriod: 12, brand: "Samsung" },
    { id: 3, name: "Навушники Sony", price: 3000, category: 'electronics', warrantyPeriod: 12, brand: "Sony" }
];
const clothing = [
    { id: 4, name: "Футболка", price: 500, category: 'clothing', size: 'M', material: "Бавовна" },
    { id: 5, name: "Джинси", price: 1500, category: 'clothing', size: 'L', material: "Денім" }
];
const foundPhone = findProduct(electronics, 2);
console.log("Знайдений телефон:", foundPhone);
const foundShirt = findProduct(clothing, 4);
console.log("Знайдена футболка:", foundShirt);
const cheapElectronics = filterByPrice(electronics, 16000);
console.log("Електроніка дешевша за 16000:", cheapElectronics);
let electronicsCart = [];
if (foundPhone) {
    electronicsCart = addToCart(electronicsCart, foundPhone, 1);
    electronicsCart = addToCart(electronicsCart, foundPhone, 2); // Додаємо ще 2 такі самі телефони
}
const headphones = findProduct(electronics, 3);
if (headphones) {
    electronicsCart = addToCart(electronicsCart, headphones, 1);
}
console.log("Кошик електроніки:", electronicsCart);
const totalElectronicsPrice = calculateTotal(electronicsCart);
console.log(`Загальна вартість кошика: ${totalElectronicsPrice} грн`);
let clothingCart = [];
if (foundShirt) {
    clothingCart = addToCart(clothingCart, foundShirt, 5);
}
console.log("Вартість одягу:", calculateTotal(clothingCart));
