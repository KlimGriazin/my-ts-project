type BaseProduct = {
    id: number;
    name: string;
    price: number;
    description?: string;
};

type Electronics = BaseProduct & {
    category: 'electronics';
    warrantyPeriod: number;
    brand: string;
};

type Clothing = BaseProduct & {
    category: 'clothing';
    size: 'S' | 'M' | 'L' | 'XL';
    material: string;
};

const findProduct = <T extends BaseProduct>(products: T[], id: number): T | undefined => {
    return products.find(product => product.id === id);
};

const filterByPrice = <T extends BaseProduct>(products: T[], maxPrice: number): T[] => {
    return products.filter(product => product.price <= maxPrice);
};

type CartItem<T> = {
    product: T;
    quantity: number;
};

const addToCart = <T extends BaseProduct>(cart: CartItem<T>[], product: T, quantity: number): CartItem<T>[] => {
    const existingItemIndex = cart.findIndex(item => item.product.id === product.id);
    if (existingItemIndex > -1) {
        const newCart = [...cart];
        newCart[existingItemIndex].quantity += quantity;
        return newCart;
    } else {
        return [...cart, { product, quantity }];
    }
};

const calculateTotal = <T extends BaseProduct>(cart: CartItem<T>[]): number => {
    return cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);
};

// ТЕСТОВІ ДАНІ ТА ВИВІД У КОНСОЛЬ
const electronics: Electronics[] = [
    { id: 1, name: "Ноутбук Dell", price: 25000, category: 'electronics', warrantyPeriod: 24, brand: "Dell" },
    { id: 2, name: "Смартфон Samsung", price: 15000, category: 'electronics', warrantyPeriod: 12, brand: "Samsung" }
];

const clothing: Clothing[] = [
    { id: 4, name: "Футболка", price: 500, category: 'clothing', size: 'M', material: "Бавовна" }
];

const foundPhone = findProduct(electronics, 2);
console.log("Знайдений телефон:", foundPhone);

const cheapElectronics = filterByPrice(electronics, 16000);
console.log("Електроніка дешевша за 16000:", cheapElectronics);

let electronicsCart: CartItem<Electronics>[] = [];
if (foundPhone) {
    electronicsCart = addToCart(electronicsCart, foundPhone, 1);
}
console.log("Загальна вартість кошика:", calculateTotal(electronicsCart));