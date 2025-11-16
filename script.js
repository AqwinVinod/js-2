//Smoothie class
class Smoothie {
    constructor(size, base, ingredients, sweetener) {
        this.size = size;
        this.base = base;
        this.ingredients = ingredients;
        this.sweetener = sweetener;
        this.price = this.calculatePrice();
    }

    calculatePrice() {
        let basePrice = { Small: 4, Medium: 6, Large: 8 }[this.size];

        let ingredientsPrice = this.ingredients.reduce((total, item) => {
            return total + parseFloat(item.price);
        }, 0);

        return basePrice + ingredientsPrice;
    }
