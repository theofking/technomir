/* ==========================================================================
   ФАЙЛ СЦЕНАРИЕВ (script.js) ДЛЯ ЛАБОРАТОРНОЙ РАБОТЫ №5
   Тема: Интеграция jQuery и Vue.js (Реактивность, директивы, анимации)
   ========================================================================== */

// ==========================================================================
// Б) ВУЕ.JS (VUE 3 INITIATION & LOGIC)
// ==========================================================================

const { createApp } = Vue;

createApp({
    // Данные приложения (Data binding)
    data() {
        return {
            searchQuery: '',
            newProduct: {
                name: '',
                category: '',
                price: ''
            },
            products: [
                { id: 1, name: "Apple iPhone 15 Pro", category: "Smartphones", price: 650000 },
                { id: 2, name: "Samsung Galaxy S24 Ultra", category: "Smartphones", price: 700000 },
                { id: 3, name: "Xiaomi Redmi Note 13", category: "Smartphones", price: 120000 },
                { id: 4, name: "MacBook Air M2", category: "Laptops", price: 580000 },
                { id: 5, name: "ASUS ROG Strix", category: "Laptops", price: 850000 }
            ]
        };
    },

    // Вычисляемые свойства (автоматическое обновление интерфейса)
    computed: {
        // Фильтрация списка в реальном времени по введенному запросу
        filteredProducts() {
            return this.products.filter(product => {
                return product.name.toLowerCase().includes(this.searchQuery.toLowerCase());
            });
        },
        // Расчет общей стоимости всех товаров
        totalPrice() {
            return this.products.reduce((sum, item) => sum + Number(item.price), 0);
        }
    },

    // Методы приложения (переписанная логика на Vue.js)
    methods: {
        // Добавление нового товара
        addNewProduct() {
            const newId = this.products.length ? Math.max(...this.products.map(p => p.id)) + 1 : 1;
            
            this.products.push({
                id: newId,
                name: this.newProduct.name,
                category: this.newProduct.category,
                price: Number(this.newProduct.price)
            });

            // Очистка полей формы
            this.newProduct.name = '';
            this.newProduct.category = '';
            this.newProduct.price = '';

            console.log("Товар успешно добавлен через Vue.js!");
        },

        // Удаление товара по ID
        removeProduct(id) {
            this.products = this.products.filter(product => product.id !== id);
            console.log(`Товар с ID ${id} удален через Vue.js`);
        },

        // Сортировка массива по цене
        sortProductsByPrice() {
            this.products.sort((a, b) => a.price - b.price);
        }
    }
}).mount('#app'); // Привязка экземпляра Vue к контейнеру #app


// ==========================================================================
// А) JQUERY (МЕТОДЫ DOM, ОБРАБОТКА СОБЫТИЙ И ЭФФЕКТЫ)
// ==========================================================================

$(document).ready(function () {

    // 1. Методы визуальных эффектов jQuery (slideToggle)
    $('#toggle-banner-btn').on('click', function () {
        $('#promo-banner').slideToggle(400); // Плавное сворачивание/разворачивание
    });

    // 2. Методы эффектов анимации и CSS (fadeTo)
    let isTransparent = false;
    $('#fade-banner-btn').on('click', function () {
        if (!isTransparent) {
            $('#promo-banner').fadeTo(300, 0.3); // Изменение прозрачности до 30%
            isTransparent = true;
        } else {
            $('#promo-banner').fadeTo(300, 1.0); // Возврат полной прозрачности
            isTransparent = false;
        }
    });

    // 3. Изменение CSS-стилей и контента при наведении мыши через jQuery
    $(document).on('mouseenter', '.product-row', function () {
        $(this).css('background-color', '#f0f8ff');
    }).on('mouseleave', '.product-row', function () {
        $(this).css('background-color', 'transparent');
    });

});