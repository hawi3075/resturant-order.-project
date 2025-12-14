// Data that would typically come from a Node.js API endpoint
const MENU_DATA = [
    { id: 1, name: 'Burger Deluxe', price: 12.50, category: 'Main', description: 'Classic beef patty...' },
    { id: 2, name: 'Fries (Large)', price: 4.00, category: 'Side', description: 'Perfectly salted...' },
    { id: 3, name: 'Caesar Salad', price: 9.75, category: 'Side', description: 'Fresh romaine...' },
    { id: 4, name: 'Cola', price: 3.00, category: 'Drink', description: 'Refreshing chilled soda.' },
];

let cart = {}; // Key: item_id, Value: { name, price, quantity }

const menuContainer = document.getElementById('menu-items');
const orderList = document.getElementById('order-list');
const orderTotalDisplay = document.getElementById('order-total');

// 1. RENDER MENU
function renderMenu() {
    menuContainer.innerHTML = MENU_DATA.map(item => `
        <div class="border p-4 rounded-lg shadow-sm bg-white">
            <h2 class="text-xl font-semibold text-gray-800">${item.name}</h2>
            <p class="text-sm text-indigo-500 mb-2">${item.category}</p>
            <p class="text-gray-600 mb-3">${item.description}</p>
            <div class="flex justify-between items-center">
                <span class="text-2xl font-bold text-green-600">$${item.price.toFixed(2)}</span>
                <button 
                    class="add-to-order bg-indigo-500 hover:bg-indigo-600 text-white py-2 px-4 rounded-full text-sm font-medium"
                    data-id="${item.id}"
                    data-name="${item.name}"
                    data-price="${item.price}"
                >
                    Add to Order
                </button>
            </div>
        </div>
    `).join('');

    // Attach event listeners to the new buttons
    document.querySelectorAll('.add-to-order').forEach(button => {
        button.addEventListener('click', handleAddItem);
    });
}

// 2. HANDLE ADD ITEM
function handleAddItem(event) {
    const { id, name, price } = event.target.dataset;
    const itemId = parseInt(id);
    const itemPrice = parseFloat(price);

    if (cart[itemId]) {
        cart[itemId].quantity++;
    } else {
        cart[itemId] = { name, price: itemPrice, quantity: 1 };
    }
    
    renderOrder();
}

// 3. RENDER ORDER AND TOTAL
function renderOrder() {
    let total = 0;
    
    const itemsHtml = Object.values(cart).map(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        return `
            <li class="flex justify-between items-center border-b pb-2">
                <div class="flex flex-col">
                    <span class="font-medium">${item.name}</span>
                    <span class="text-sm text-gray-500">Qty: ${item.quantity} @ $${item.price.toFixed(2)}</span>
                </div>
                <span class="font-bold text-lg text-red-500">
                    $${itemTotal.toFixed(2)}
                </span>
            </li>
        `;
    }).join('');

    orderList.innerHTML = itemsHtml;
    orderTotalDisplay.textContent = `$${total.toFixed(2)}`;
}

// 4. SUBMIT ORDER (Simulated)
document.getElementById('submit-order').addEventListener('click', () => {
    if (Object.keys(cart).length === 0) {
        alert('Please add items to your order first!');
        return;
    }
    
    // In a real application, you would send this data to your Node.js/Express server:
    // fetch('/api/orders', { method: 'POST', body: JSON.stringify(cart) })
    
    console.log('Order submitted:', cart);
    alert(`Order for $${orderTotalDisplay.textContent} submitted successfully!`);
    
    // Clear the cart for a new order
    cart = {};
    renderOrder();
});

// Initialize the application
renderMenu();