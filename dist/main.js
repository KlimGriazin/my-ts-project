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
// ТЕСТОВІ ДАНІ ТА ВИВІД У КОНСОЛЬ
const electronics = [
    { id: 1, name: "Ноутбук Dell", price: 25000, category: 'electronics', warrantyPeriod: 24, brand: "Dell" },
    { id: 2, name: "Смартфон Samsung", price: 15000, category: 'electronics', warrantyPeriod: 12, brand: "Samsung" }
];
const clothing = [
    { id: 4, name: "Футболка", price: 500, category: 'clothing', size: 'M', material: "Бавовна" }
];
const foundPhone = findProduct(electronics, 2);
console.log("Знайдений телефон:", foundPhone);
const cheapElectronics = filterByPrice(electronics, 16000);
console.log("Електроніка дешевша за 16000:", cheapElectronics);
let electronicsCart = [];
if (foundPhone) {
    electronicsCart = addToCart(electronicsCart, foundPhone, 1);
}
console.log("Загальна вартість кошика:", calculateTotal(electronicsCart));
