class Pizza {
  constructor(type, variant) {
    this.type = type;
    this.variant = variant;

    // Base prices
    this.basePrice = (variant === "veg") ? 300 : 400;

    // Track extras
    this.extraCheese = false;
    this.extraToppings = false;
    this.paperBag = false;

    // Costs
    this.cheesePrice = (variant === "veg") ? 80 : 80;
    this.toppingsPrice = (variant === "veg") ? 70 : 120;
    this.paperBagPrice = 20;

    // If deluxe, add by default
    if (type === "deluxe") {
      this.extraCheese = true;
      this.extraToppings = true;
    }
  }

  addExtraCheese() {
    this.extraCheese = true; // ensures no duplication
  }

  addExtraToppings() {
    this.extraToppings = true; // ensures no duplication
  }

  addPaperBag() {
    this.paperBag = true;
  }

  getBill() {
    let total = this.basePrice;
    let bill = `Base Price Of The Pizza: ${this.basePrice}\n`;

    // Cheese first
    if (this.extraCheese) {
      total += this.cheesePrice;
      bill += `Extra Cheese Added: ${this.cheesePrice}\n`;
    }

    // Then toppings
    if (this.extraToppings) {
      total += this.toppingsPrice;
      bill += `Extra Toppings Added: ${this.toppingsPrice}\n`;
    }

    // Paper bag
    if (this.paperBag) {
      total += this.paperBagPrice;
      bill += `Paperbag Added: ${this.paperBagPrice}\n`;
    }

    bill += `Total Price: ${total}`;
    return bill;
  }
}


// UI Handler
function generateBill() {
  const type = document.getElementById("type").value;
  const variant = document.getElementById("variant").value;

  const pizza = new Pizza(type, variant);

  if (document.getElementById("cheese").checked) pizza.addExtraCheese();
  if (document.getElementById("toppings").checked) pizza.addExtraToppings();
  if (document.getElementById("paperbag").checked) pizza.addPaperBag();

  document.getElementById("bill_output").textContent = pizza.getBill();
}
