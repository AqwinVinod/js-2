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

     getDescription() {
        return `
            <h2>Your Smoothie</h2>
            <p><strong>Size:</strong> ${this.size}</p>
            <p><strong>Base:</strong> ${this.base}</p>
            <p><strong>Ingredients:</strong> ${this.ingredients.map(i => i.name).join(", ")}</p>
            <p><strong>Sweetener:</strong> ${this.sweetener}</p>
            <h3>Total Price: $${this.price.toFixed(2)}</h3>
            <img src="smoothie.png" alt="Smoothie" style="width:150px; margin-top:10px;">
        `;
    }
}

//Handle form submission
document.getElementById("smoothieForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const size = document.getElementById("size").value;
    const base = document.getElementById("base").value;
    const sweetener = document.getElementById("sweetener").value;

    //Collection of ingredients with their price
    const ingredientCheckboxes = document.querySelectorAll(".ingredients input:checked");
    const ingredients = [...ingredientCheckboxes].map(item => ({
        name: item.value,
        price: item.dataset.price
    }));

    //Create a Smoothie
    const smoothie = new Smoothie(size, base, ingredients, sweetener);

    //Output the description
    document.getElementById("output").innerHTML = smoothie.getDescription();
});