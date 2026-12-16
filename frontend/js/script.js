
// Cart ke food items store karne ke liye empty array
let cart = [];

// Menu page ke Add to Cart buttons hasil karna
const addButtons = document.querySelectorAll(".add-to-cart");

// Cart table ka tbody hasil karna
const cartItems = document.getElementById("cartItems");

// Total bill show karne wala element hasil karna
const totalBill = document.getElementById("totalBill");

// Customer order form hasil karna
const orderForm = document.getElementById("orderForm");
// Get the element that displays order messages
const orderMessage = document.getElementById("orderMessage");


// Check karna ke current page Menu page hai ya nahi
if (cartItems && totalBill && orderForm) {

    // Har Add to Cart button par click event lagana
    addButtons.forEach(function(button) {

        // Button click hone par ye function chalega
        button.addEventListener("click", function() {

            // Button se food ka naam hasil karna
            const foodName = button.dataset.name;

            // Button se food ki price hasil karna
            const foodPrice = Number(button.dataset.price);

            // Current food card ka quantity input hasil karna
            const quantityInput = button.parentElement.querySelector(".quantity");

            // Quantity ko number mein convert karna
            const quantity = Number(quantityInput.value);

            // Quantity ko validate karna
            if (!Number.isInteger(quantity) || quantity < 1) {

                // Ghalat quantity par message show karna
                orderMessage.textContent = "Please add food to your cart first.";
orderMessage.className = "mt-3 text-danger fw-bold";

                // Function ko yahin rok dena
                return;
            }

            // Check karna ke food cart mein pehle se hai ya nahi
            const existingItem = cart.find(function(item) {

                // Food ka naam match karna
                return item.foodName === foodName;

            });

            // Agar food pehle se cart mein hai
            if (existingItem) {

                // Purani quantity mein nayi quantity add karna
                existingItem.quantity += quantity;

            } else {

                // Naya food object banana
                const newItem = {
                    foodName: foodName,
                    price: foodPrice,
                    quantity: quantity
                };

                // Naye food ko cart mein add karna
                cart.push(newItem);

            }

            // Cart ko dobara screen par show karna
            showCart();

        });

    });


    // Cart ke tamam items screen par show karna
    function showCart() {

        // Purani cart rows remove karna
        cartItems.replaceChildren();

        // Cart ke har item par loop chalana
        cart.forEach(function(item, index) {

            // Table ki nayi row create karna
            const row = document.createElement("tr");

            // Food name ke liye cell create karna
            const nameCell = document.createElement("td");

            // Food name cell mein likhna
            nameCell.textContent = item.foodName;

            // Price ke liye cell create karna
            const priceCell = document.createElement("td");

            // Food price cell mein likhna
            priceCell.textContent = "Rs. " + item.price;

            // Quantity ke liye cell create karna
            const quantityCell = document.createElement("td");

            // Quantity cell mein likhna
            quantityCell.textContent = item.quantity;

            // Subtotal ke liye cell create karna
            const subtotalCell = document.createElement("td");

            // Price ko quantity se multiply karna
            subtotalCell.textContent = "Rs. " + (item.price * item.quantity);

            // Action ke liye cell create karna
            const actionCell = document.createElement("td");

            // Remove button create karna
            const removeButton = document.createElement("button");

            // Button ka text set karna
            removeButton.textContent = "Remove";

            // Button ko Bootstrap classes dena
            removeButton.className = "btn btn-danger btn-sm";

            // Remove button par click event lagana
            removeButton.addEventListener("click", function() {

                // Selected item ko cart se remove karna
                removeItem(index);

            });

            // Remove button ko action cell mein add karna
            actionCell.appendChild(removeButton);

            // Name cell ko row mein add karna
            row.appendChild(nameCell);

            // Price cell ko row mein add karna
            row.appendChild(priceCell);

            // Quantity cell ko row mein add karna
            row.appendChild(quantityCell);

            // Subtotal cell ko row mein add karna
            row.appendChild(subtotalCell);

            // Action cell ko row mein add karna
            row.appendChild(actionCell);

            // Complete row ko cart table mein add karna
            cartItems.appendChild(row);

        });

        // Total bill calculate karna
        calculateTotal();

    }


    // Cart se selected food remove karna
    function removeItem(index) {

        // Selected index wala item delete karna
        cart.splice(index, 1);

        // Updated cart show karna
        showCart();

    }


    // Cart ka total bill calculate karna
    function calculateTotal() {

        // Total ko zero se start karna
        let total = 0;

        // Cart ke tamam items par loop chalana
        cart.forEach(function(item) {

            // Har item ka subtotal total mein add karna
            total += item.price * item.quantity;

        });

        // Total bill page par show karna
        totalBill.textContent = total;

    }


    // Customer ka order backend ko bhejna
    async function placeOrder(event) {

        // Form ka default page reload rokna
        event.preventDefault();

        // Check karna ke cart empty to nahi
        if (cart.length === 0) {

            // Empty cart ka message show karna
        
orderMessage.textContent = "Please add food to your cart first.";
orderMessage.className = "mt-3 text-danger fw-bold";
            // Function ko rok dena
            return;
        }

        // Customer ka naam hasil karna
        const customerName = document.getElementById("customerName").value.trim();

        // Customer ka phone number hasil karna
        const phone = document.getElementById("phone").value.trim();

        // Customer ka address hasil karna
        const address = document.getElementById("address").value.trim();

        // Complete order data banana
        const orderData = {
            customerName: customerName,
            phone: phone,
            address: address,
            items: cart,
            totalAmount: Number(totalBill.textContent)
        };

        // Backend request ke liye try block start karna
        try {

            // Backend API ko order bhejna
            const response = await fetch("http://localhost:5001/api/orders", {

                // POST method use karna
                method: "POST",

                // JSON content type set karna
                headers: {
                    "Content-Type": "application/json"
                },

                // Order data ko JSON mein convert karna
                body: JSON.stringify(orderData)

            });

            // Backend ka response hasil karna
            const result = await response.json();

            // Check karna ke response successful hai ya nahi
            if (!response.ok) {

                // Error message create karna
                throw new Error(result.message || "Order could not be placed.");

            }

           // Display the success message inside the website
orderMessage.textContent = "Your order has been placed successfully!";
orderMessage.className = "mt-3 text-success fw-bold";

            // Cart ko empty karna
            cart = [];

            // Empty cart screen par show karna
            showCart();

            // Customer form ke fields clear karna
            orderForm.reset();

        } catch (error) {

            // Error ka message show karna
        
            orderMessage.textContent = "Order Error: " + error.message;
orderMessage.className = "mt-3 text-danger fw-bold";

        }

    }


    // Form submit hone par placeOrder function chalana
    orderForm.addEventListener("submit", placeOrder);

}
