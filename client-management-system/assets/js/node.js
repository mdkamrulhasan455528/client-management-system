// 1. Role-based Login Redirect
function handleClientLogin(event) {
    event.preventDefault();
    const role = document.getElementById('userRole').value;
    if (role === 'admin') {
        window.location.href = 'admin/dashboard.html';
    } else {
        window.location.href = 'user/dashboard.html';
    }
}

// 2. Live Service Search & Category Filter (services.html)
function filterServices() {
    const searchInput = document.getElementById('serviceSearchInput');
    const catSelect = document.getElementById('categoryFilterSelect');
    if (!searchInput || !catSelect) return;

    const searchText = searchInput.value.toLowerCase();
    const selectedCat = catSelect.value.toLowerCase();
    const cards = document.querySelectorAll('.service-item');

    cards.forEach(card => {
        const name = card.getAttribute('data-name').toLowerCase();
        const cat = card.getAttribute('data-category').toLowerCase();

        const matchesSearch = name.includes(searchText) || cat.includes(searchText);
        const matchesCat = selectedCat === 'all' || cat === selectedCat;

        card.style.display = (matchesSearch && matchesCat) ? 'block' : 'none';
    });
}

// 3. Universal Table Search Filter (For Admin & Client Panels)
function filterTable(inputId, tableId) {
    const input = document.getElementById(inputId);
    const table = document.getElementById(tableId);
    if (!input || !table) return;

    const filter = input.value.toLowerCase();
    const rows = table.getElementsByTagName('tr');

    for (let i = 1; i < rows.length; i++) {
        const rowText = rows[i].innerText.toLowerCase();
        rows[i].style.display = rowText.includes(filter) ? '' : 'none';
    }
}

// 4. Mark Project as Completed (Admin Panel)
function markCompleted(btn) {
    const row = btn.closest('tr');
    const statusCell = row.querySelector('.status-cell');
    if (statusCell) {
        statusCell.innerHTML = '<span class="status-pill status-completed"><i class="fa-solid fa-circle-check"></i> Completed</span>';
    }
    btn.remove();
}

// 5. Delete Table Row
function deleteRow(btn) {
    if (confirm('Are you sure you want to remove this record?')) {
        btn.closest('tr').remove();
    }
}

// 6. Demo Form Submit Alert
function showDemoAlert(event, message) {
    event.preventDefault();
    alert(message);
    event.target.reset();
}