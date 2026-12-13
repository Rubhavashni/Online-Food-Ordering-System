
// ==========================================
// ONLINE FOOD ORDERING SYSTEM
// JavaScript Functionality
// ==========================================


// 1. Initialize Shopping Cart

let cart = [];


// 2. Select HTML Elements

const foodCards = document.querySelectorAll(".food-card");

const cartTableBody = document.querySelector(".order tbody");

const subtotalElement = document.querySelector(".bill p:nth-child(1)");

const discountElement = document.querySelector(".bill p:nth-child(2)");

const grandTotalElement = document.querySelector(".bill h3");

const checkoutButton = document.querySelector(".bill button");

const customerForm = document.querySelector(".customer form");


// 3. Add Food Items to Cart

foodCards.forEach((card) => {

    const addButton = card.querySelector("button");

    addButton.addEventListener("click", () => {

        const foodName = card.querySelector("h3").textContent;

        const priceText = card.querySelector("h4").textContent;

        const price = Number(priceText.replace(/[^0-9.]/g, ""));

        const quantityInput = card.querySelector("input");

        const quantity = Number(quantityInput.value);

        // Validate quantity

        if (!Number.isInteger(quantity) || quantity < 1) {

            alert("Please enter a valid quantity.");

            return;

        }

        // Check whether item already exists

        const existingItem = cart.find(
            item => item.name === foodName
        );

        if (existingItem) {

            existingItem.quantity += quantity;

        } else {

            cart.push({

                name: foodName,

                price: price,

                quantity: quantity

            });

        }

        alert(foodName + " added to cart successfully!");

        quantityInput.value = 1;

        displayCart();

    });

});


// 4. Display Shopping Cart

function displayCart() {

    cartTableBody.innerHTML = "";

    if (cart.length === 0) {

        const row = document.createElement("tr");

        const cell = document.createElement("td");

        cell.colSpan = 4;

        cell.textContent = "Your cart is currently empty.";

        row.appendChild(cell);

        cartTableBody.appendChild(row);

    }

    cart.forEach((item, index) => {

        const row = document.createElement("tr");

        const amount = item.price * item.quantity;

        const nameCell = document.createElement("td");

        nameCell.textContent = item.name;

        const quantityCell = document.createElement("td");

        quantityCell.textContent = item.quantity;

        const priceCell = document.createElement("td");

        priceCell.textContent = "Rs." + item.price.toFixed(2);

        const amountCell = document.createElement("td");

        amountCell.textContent = "Rs." + amount.toFixed(2);

        // Add remove button inside food name cell

        const removeButton = document.createElement("button");

        removeButton.textContent = "Remove";

        removeButton.type = "button";

        removeButton.addEventListener("click", () => {

            removeItem(index);

        });

        nameCell.appendChild(document.createElement("br"));

        nameCell.appendChild(removeButton);

        row.appendChild(nameCell);

        row.appendChild(quantityCell);

        row.appendChild(priceCell);

        row.appendChild(amountCell);

        cartTableBody.appendChild(row);

    });

    calculateBill();

}


// 5. Remove Food Items from Cart

function removeItem(index) {

    cart.splice(index, 1);

    displayCart();

}


// 6. Calculate Subtotal, Discount and Grand Total

function calculateBill() {

    let subtotal = 0;

    cart.forEach((item) => {

        subtotal += item.price * item.quantity;

    });

    let discount = 0;

    // Apply 10% discount for orders of Rs.500 or above

    if (subtotal >= 500) {

        discount = subtotal * 0.10;

    }

    const grandTotal = subtotal - discount;

    subtotalElement.textContent =
        "Subtotal: Rs." + subtotal.toFixed(2);

    discountElement.textContent =
        "Discount: Rs." + discount.toFixed(2);

    grandTotalElement.textContent =
        "Grand Total: Rs." + grandTotal.toFixed(2);

}


// 7. Proceed to Checkout

checkoutButton.addEventListener("click", () => {

    if (cart.length === 0) {

        alert("Your shopping cart is empty. Please add food items.");

        return;

    }

    document.querySelector("#customer").scrollIntoView({

        behavior: "smooth"

    });

});


// 8. Customer Form Validation and Order Submission

customerForm.addEventListener("submit", (event) => {

    event.preventDefault();

    if (cart.length === 0) {

        alert("Please add food items before placing an order.");

        return;

    }

    const customerName =
        document.querySelector("#customer-name").value.trim();

    const email =
        document.querySelector("#email").value.trim();

    const phone =
        document.querySelector("#phone").value.trim();

    const address =
        document.querySelector("#address").value.trim();

    const paymentMethod =
        document.querySelector("#payment").value;

    if (!customerName || !email || !phone || !address || !paymentMethod) {

        alert("Please complete all customer details.");

        return;

    }

    let totalItems = 0;

    cart.forEach((item) => {

        totalItems += item.quantity;

    });

    let subtotal = 0;

    cart.forEach((item) => {

        subtotal += item.price * item.quantity;

    });

    const discount = subtotal >= 500 ? subtotal * 0.10 : 0;

    const finalAmount = subtotal - discount;

    // Display Order Confirmation

    alert(

        "ORDER PLACED SUCCESSFULLY!\n\n" +

        "Customer Name: " + customerName + "\n" +

        "Email: " + email + "\n" +

        "Mobile: " + phone + "\n" +

        "Delivery Address: " + address + "\n" +

        "Total Items: " + totalItems + "\n" +

        "Subtotal: Rs." + subtotal.toFixed(2) + "\n" +

        "Discount: Rs." + discount.toFixed(2) + "\n" +

        "Grand Total: Rs." + finalAmount.toFixed(2) + "\n" +

        "Payment Method: " + paymentMethod

    );

    // Reset cart after successful client-side confirmation

    cart = [];

    customerForm.reset();

    displayCart();

});


// 9. Initialize Shopping Cart Display

displayCart();
