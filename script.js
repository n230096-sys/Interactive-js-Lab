// Global Variables
const canteenName = "RGUKT Campus Canteen";
const gstRate = 0.05;

let cartItems = [];


// MODULE 1: VARIABLES AND SCOPE

function showVariables() {

    var foodItem = "Biryani";
    let quantity = 2;
    const price = 150;

    console.log("var example:", foodItem);
    console.log("let example:", quantity);
    console.log("const example:", price);
    console.log("Global variable:", canteenName);

    // Function Scope
    function calculateBill() {

        let total = price * quantity;

        // Block Scope
        if (total > 0) {
            const message = "Block scope example";
            console.log(message);
        }

        // Lexical Scope
        function displayTotal() {
            console.log("Total:", total);
        }

        displayTotal();

        return total;
    }

    document.getElementById("variableResult").innerText =
        "Variables and Scope executed. Total: ₹" + calculateBill();

}


// MODULE 2: FUNCTIONS

// Function Declaration
function calculateTotal(price, quantity) {
    return price * quantity;
}

function runDeclaration() {

    let total = calculateTotal(100, 2);

    document.getElementById("functionResult").innerText =
        "Function Declaration: Total = ₹" + total;
}


// Function Expression
const calculateGST = function(amount) {
    return amount * gstRate;
};

function runExpression() {

    let gst = calculateGST(500);

    document.getElementById("functionResult").innerText =
        "Function Expression: GST = ₹" + gst;
}


// Arrow Function
const calculateDiscount = (amount) => amount * 0.10;

function runArrow() {

    let discount = calculateDiscount(500);

    document.getElementById("functionResult").innerText =
        "Arrow Function: Discount = ₹" + discount;
}


// Function without Parameters
function welcome() {
    console.log("Welcome to RGUKT Canteen");
}


// Function without Return Value
function showMessage() {
    console.log("Order placed successfully");
}


// Anonymous Function
document.addEventListener("DOMContentLoaded", function() {

    document.getElementById("anonymousButton").addEventListener("click", function() {

        document.getElementById("functionResult").innerText =
            "Anonymous Function Executed";

    });

});


// IIFE
function runIIFE() {

    (function() {

        document.getElementById("functionResult").innerText =
            "IIFE executed successfully";

        console.log("Canteen Application Initialized");

    })();

}


// MODULE 3: EVENTS

document.addEventListener("DOMContentLoaded", function() {

    console.log("Page is ready");

    // Mouse Events

    let mouseButton = document.getElementById("mouseButton");

    mouseButton.addEventListener("click", function() {
        document.getElementById("eventResult").innerText =
            "Button Clicked";
    });

    mouseButton.addEventListener("mouseover", function() {

        mouseButton.style.backgroundColor = "orange";

        document.getElementById("eventResult").innerText =
            "Mouse Over Event";

    });

    mouseButton.addEventListener("mouseout", function() {

        mouseButton.style.backgroundColor = "darkgreen";

        document.getElementById("eventResult").innerText =
            "Mouse Out Event";

    });

    mouseButton.addEventListener("dblclick", function() {

        document.getElementById("eventResult").innerText =
            "Double Click Event";

    });


    // Keyboard Event

    document.addEventListener("keydown", function(event) {

        document.getElementById("keyResult").innerText =
            "Key Pressed: " + event.key;

    });


    // Input Event

    document.getElementById("searchBox").addEventListener("input", function() {

        document.getElementById("searchResult").innerText =
            "You entered: " + this.value;

    });


    // Keyup Event

    document.getElementById("searchBox").addEventListener("keyup", function() {

        console.log("Key released:", this.value);

    });


    // Focus Event

    document.getElementById("demoName").addEventListener("focus", function() {

        this.style.backgroundColor = "lightyellow";

    });


    // Blur Event

    document.getElementById("demoName").addEventListener("blur", function() {

        this.style.backgroundColor = "white";

    });


    // Change Event

    document.getElementById("demoName").addEventListener("change", function() {

        console.log("Name changed:", this.value);

    });


    // Form Submit Event

    document.getElementById("demoForm").addEventListener("submit", function(event) {

        event.preventDefault();

        let name = document.getElementById("demoName").value;

        document.getElementById("formResult").innerText =
            "Welcome " + name;

    });


    // DOM Event Property

    document.getElementById("domButton").onclick = function() {

        document.getElementById("triggerResult").innerText =
            "DOM Event Property Executed";

    };


    // addEventListener()

    let triggerButton = document.getElementById("triggerButton");

    triggerButton.addEventListener("click", triggerMessage);


    // removeEventListener()

    document.getElementById("removeButton").addEventListener("click", function() {

        triggerButton.removeEventListener("click", triggerMessage);

        document.getElementById("triggerResult").innerText =
            "Event Listener Removed";

    });


    // click() Event

    document.getElementById("autoAddButton").addEventListener("click", function() {

        document.querySelector(".addButton").click();

    });


    // dispatchEvent() and Custom Event

    document.getElementById("customButton").addEventListener("click", function() {

        let event = new CustomEvent("orderPlaced", {
            detail: {
                status: "Success"
            }
        });

        document.dispatchEvent(event);

    });


    document.addEventListener("orderPlaced", function(event) {

        document.getElementById("triggerResult").innerText =
            "Custom Event: " + event.detail.status;

    });


    // Cart Update Event

    document.getElementById("cart").addEventListener("itemAdded", function() {

        console.log("Cart Updated");

    });


    // Food Search

    document.getElementById("foodSearch").addEventListener("input", function() {

        let searchText = this.value.toLowerCase();

        let foodCards = document.querySelectorAll(".food");

        foodCards.forEach(function(card) {

            if (card.innerText.toLowerCase().includes(searchText)) {
                card.style.display = "inline-block";
            } else {
                card.style.display = "none";
            }

        });

    });


    // Add Food to Cart

    let buttons = document.querySelectorAll(".addButton");

    buttons.forEach(function(button) {

        button.addEventListener("click", function() {

            let name = this.dataset.name;
            let price = Number(this.dataset.price);

            addToCart(name, price);

        });

    });


    // Place Order

    document.getElementById("placeOrderButton").addEventListener("click", placeOrder);


    // IIFE: Application Initialization

    (function() {

        console.log(canteenName + " Initialized");

        welcome();

    })();

});


// Event Trigger Function

function triggerMessage() {

    document.getElementById("triggerResult").innerText =
        "addEventListener Executed";

}


// Inline Event

function inlineMessage() {

    document.getElementById("triggerResult").innerText =
        "Inline Event Executed";

}


// MODULE 4: SHOPPING CART

// Add Item to Cart

function addToCart(name, price) {

    let found = cartItems.find(function(item) {
        return item.name === name;
    });

    if (found) {

        found.quantity++;

    } else {

        cartItems.push({
            name: name,
            price: price,
            quantity: 1
        });

    }

    updateCart();

    document.getElementById("cart").dispatchEvent(
        new Event("itemAdded")
    );

}


// Increase or Decrease Quantity

function changeQuantity(index, value) {

    cartItems[index].quantity += value;

    if (cartItems[index].quantity <= 0) {

        cartItems.splice(index, 1);

    }

    updateCart();

}


// Remove Item

function removeItem(index) {

    cartItems.splice(index, 1);

    updateCart();

}


// MODULE 5: POPUP BOXES

// Alert Box

function showAlert() {

    alert("Welcome to RGUKT Campus Canteen!");

}


// Confirm Box

function confirmDemo() {

    let result = confirm("Do you want to place an order?");

    if (result) {

        document.getElementById("customerResult").innerText =
            "Order Confirmed";

    } else {

        document.getElementById("customerResult").innerText =
            "Order Cancelled";

    }

}


// Prompt Box

function askName() {

    let customerName = prompt("Enter your name:");

    if (customerName !== null && customerName.trim() !== "") {

        document.getElementById("customerResult").innerText =
            "Welcome " + customerName;

    }

}


// MODULE 6: UPDATE SHOPPING CART

function updateCart() {

    let cart = document.getElementById("cart");

    let total = 0;

    cart.innerHTML = "";

    if (cartItems.length === 0) {

        cart.innerHTML = "<p>Your cart is empty.</p>";

        document.getElementById("bill").innerText = "";

        return;

    }


    cartItems.forEach(function(item, index) {

        let subtotal = calculateTotal(item.price, item.quantity);

        total += subtotal;

        let row = document.createElement("p");

        row.innerHTML =
            item.name + " - ₹" + item.price +
            " x " + item.quantity +
            " = ₹" + subtotal +
            " <button onclick='changeQuantity(" + index + ", 1)'>+</button>" +
            " <button onclick='changeQuantity(" + index + ", -1)'>-</button>" +
            " <button onclick='removeItem(" + index + ")'>Remove</button>";

        cart.appendChild(row);

    });


    // GST Calculation

    let gst = calculateGST(total);


    // Discount Calculation

    let discount = calculateDiscount(total);


    // Final Bill

    let finalAmount = total + gst - discount;

    document.getElementById("bill").innerText =
        "Total: ₹" + total.toFixed(2) +
        " | GST (5%): ₹" + gst.toFixed(2) +
        " | Discount (10%): ₹" + discount.toFixed(2) +
        " | Final Bill: ₹" + finalAmount.toFixed(2);

}


// MODULE 7: PLACE ORDER

function placeOrder() {

    if (cartItems.length === 0) {

        alert("Your Cart is Empty!");

        return;

    }


    // Prompt Box

    let customerName = prompt("Enter your name:");

    if (customerName === null || customerName.trim() === "") {

        alert("Please enter your name.");

        return;

    }


    // Confirm Box

    let result = confirm(
        "Hello " + customerName + ", Do you want to place your order?"
    );


    if (result) {

        // Alert Box

        alert("Order Placed Successfully! Thank You " + customerName);

        document.getElementById("customerResult").innerText =
            "Order placed by " + customerName;

        cartItems = [];

        updateCart();


        // Custom Event

        let orderEvent = new CustomEvent("orderPlaced", {

            detail: {
                status: "Order Successful"
            }

        });

        document.dispatchEvent(orderEvent);

        showMessage();

    } else {

        alert("Order Cancelled");

    }

}