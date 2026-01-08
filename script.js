// Sample order data
const orders = [
    {
        id: 'ORD-2401',
        customer: { name: 'Sarah Johnson', email: 'sarah.j@email.com' },
        date: '2024-01-15',
        amount: 1299.00,
        items: 3,
        status: 'completed',
        payment: 'paid'
    },
    {
        id: 'ORD-2402',
        customer: { name: 'Michael Chen', email: 'michael.c@email.com' },
        date: '2024-01-15',
        amount: 856.50,
        items: 2,
        status: 'processing',
        payment: 'paid'
    },
    {
        id: 'ORD-2403',
        customer: { name: 'Emma Williams', email: 'emma.w@email.com' },
        date: '2024-01-14',
        amount: 2145.00,
        items: 5,
        status: 'pending',
        payment: 'unpaid'
    },
    {
        id: 'ORD-2404',
        customer: { name: 'James Brown', email: 'james.b@email.com' },
        date: '2024-01-14',
        amount: 499.99,
        items: 1,
        status: 'completed',
        payment: 'paid'
    },
    {
        id: 'ORD-2405',
        customer: { name: 'Olivia Davis', email: 'olivia.d@email.com' },
        date: '2024-01-13',
        amount: 1750.00,
        items: 4,
        status: 'processing',
        payment: 'paid'
    },
    {
        id: 'ORD-2406',
        customer: { name: 'William Martinez', email: 'william.m@email.com' },
        date: '2024-01-13',
        amount: 325.00,
        items: 1,
        status: 'cancelled',
        payment: 'unpaid'
    },
    {
        id: 'ORD-2407',
        customer: { name: 'Sophia Garcia', email: 'sophia.g@email.com' },
        date: '2024-01-12',
        amount: 999.99,
        items: 2,
        status: 'completed',
        payment: 'paid'
    },
    {
        id: 'ORD-2408',
        customer: { name: 'Benjamin Lee', email: 'ben.lee@email.com' },
        date: '2024-01-12',
        amount: 1450.00,
        items: 3,
        status: 'pending',
        payment: 'unpaid'
    },
    {
        id: 'ORD-2409',
        customer: { name: 'Isabella Taylor', email: 'bella.t@email.com' },
        date: '2024-01-11',
        amount: 2890.00,
        items: 6,
        status: 'completed',
        payment: 'paid'
    },
    {
        id: 'ORD-2410',
        customer: { name: 'Lucas Anderson', email: 'lucas.a@email.com' },
        date: '2024-01-11',
        amount: 675.50,
        items: 2,
        status: 'processing',
        payment: 'paid'
    },
    {
        id: 'ORD-2411',
        customer: { name: 'Mia Thomas', email: 'mia.t@email.com' },
        date: '2024-01-10',
        amount: 1125.00,
        items: 3,
        status: 'completed',
        payment: 'paid'
    },
    {
        id: 'ORD-2412',
        customer: { name: 'Ethan Jackson', email: 'ethan.j@email.com' },
        date: '2024-01-10',
        amount: 2300.00,
        items: 5,
        status: 'pending',
        payment: 'unpaid'
    }
];

// State
let currentPage = 1;
const itemsPerPage = 10;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    renderStats();
    renderOrders();
    setupPagination();
    setupEventListeners();
});

// Calculate and render statistics
function renderStats() {
    const totalOrders = orders.length;
    const totalRevenue = orders.reduce((sum, order) => sum + order.amount, 0);
    const pendingOrders = orders.filter(order => order.status === 'pending').length;
    const avgOrderValue = totalRevenue / totalOrders;

    document.getElementById('totalOrders').textContent = totalOrders;
    document.getElementById('totalRevenue').textContent = `$${totalRevenue.toLocaleString('en-US', { minimumFractionDigits: 2 })}`;
    document.getElementById('pendingOrders').textContent = pendingOrders;
    document.getElementById('avgOrderValue').textContent = `$${avgOrderValue.toLocaleString('en-US', { minimumFractionDigits: 2 })}`;
}

// Render orders table
function renderOrders() {
    const tbody = document.getElementById('ordersTableBody');
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const paginatedOrders = orders.slice(start, end);

    tbody.innerHTML = '';

    paginatedOrders.forEach(order => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>
                <input type="checkbox" class="order-checkbox" data-id="${order.id}">
            </td>
            <td>
                <span class="order-id">${order.id}</span>
            </td>
            <td>
                <div class="customer-info">
                    <div class="customer-avatar">
                        <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(order.customer.name)}&background=random" alt="${order.customer.name}">
                    </div>
                    <div>
                        <div class="customer-name">${order.customer.name}</div>
                        <div class="customer-email">${order.customer.email}</div>
                    </div>
                </div>
            </td>
            <td>${formatDate(order.date)}</td>
            <td>$${order.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</td>
            <td>${order.items} items</td>
            <td>
                <span class="status-badge ${order.status}">${capitalizeFirst(order.status)}</span>
            </td>
            <td>
                <span class="payment-badge ${order.payment}">${capitalizeFirst(order.payment)}</span>
            </td>
            <td>
                <button class="action-btn" onclick="viewOrder('${order.id}')">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="12" cy="12" r="1"></circle>
                        <circle cx="12" cy="5" r="1"></circle>
                        <circle cx="12" cy="19" r="1"></circle>
                    </svg>
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });

    updatePaginationInfo();
}

// Setup pagination
function setupPagination() {
    const totalPages = Math.ceil(orders.length / itemsPerPage);
    const pageNumbers = document.getElementById('pageNumbers');
    
    pageNumbers.innerHTML = '';

    for (let i = 1; i <= totalPages; i++) {
        const pageBtn = document.createElement('button');
        pageBtn.className = `page-number ${i === currentPage ? 'active' : ''}`;
        pageBtn.textContent = i;
        pageBtn.addEventListener('click', () => {
            currentPage = i;
            renderOrders();
            setupPagination();
        });
        pageNumbers.appendChild(pageBtn);
    }

    // Update prev/next buttons
    document.getElementById('prevBtn').disabled = currentPage === 1;
    document.getElementById('nextBtn').disabled = currentPage === totalPages;
}

// Update pagination info
function updatePaginationInfo() {
    const start = (currentPage - 1) * itemsPerPage + 1;
    const end = Math.min(currentPage * itemsPerPage, orders.length);
    
    document.getElementById('showingCount').textContent = `${start}-${end}`;
    document.getElementById('totalCount').textContent = orders.length;
}

// Setup event listeners
function setupEventListeners() {
    // Select all checkbox
    document.getElementById('selectAll').addEventListener('change', function(e) {
        const checkboxes = document.querySelectorAll('.order-checkbox');
        checkboxes.forEach(cb => cb.checked = e.target.checked);
    });

    // Pagination buttons
    document.getElementById('prevBtn').addEventListener('click', () => {
        if (currentPage > 1) {
            currentPage--;
            renderOrders();
            setupPagination();
        }
    });

    document.getElementById('nextBtn').addEventListener('click', () => {
        const totalPages = Math.ceil(orders.length / itemsPerPage);
        if (currentPage < totalPages) {
            currentPage++;
            renderOrders();
            setupPagination();
        }
    });

    // Add order button
    document.getElementById('addOrderBtn').addEventListener('click', () => {
        alert('Add New Order functionality would be implemented here');
    });

    // Filter button
    document.getElementById('filterBtn').addEventListener('click', () => {
        alert('Filter functionality would be implemented here');
    });
}

// View order details
function viewOrder(orderId) {
    const order = orders.find(o => o.id === orderId);
    if (order) {
        alert(`Order Details:\n\nOrder ID: ${order.id}\nCustomer: ${order.customer.name}\nAmount: $${order.amount}\nStatus: ${order.status}`);
    }
}

// Utility functions
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { month: 'short', day: 'numeric', year: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}

function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}
