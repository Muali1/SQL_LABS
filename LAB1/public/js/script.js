function showResults(data, title) {
    const resultsDiv = document.getElementById('results');
    let html = `<h3>${title}</h3>`;
    
    if (data.error) {
        html += `<div class="error-message">${data.error}</div>`;
    } else if (data.success) {
        html += `<div class="success-message">${data.success}</div>`;
    } else if (data.databases) {
        html += '<ul>';
        data.databases.forEach(db => {
            html += `<li>${db.Database}</li>`;
        });
        html += '</ul>';
    } else if (data.users) {
        html += '<ul>';
        data.users.forEach(user => {
            html += `<li>${user.User}@${user.Host}</li>`;
        });
        html += '</ul>';
    }
    
    resultsDiv.innerHTML = html;
}

function listDatabases() {
    fetch('/dashboard/list-databases')
        .then(response => response.json())
        .then(data => showResults(data, 'Databases'))
        .catch(error => showResults({error: 'Error fetching databases'}, 'Error'));
}

function listUsers() {
    fetch('/dashboard/list-users')
        .then(response => response.json())
        .then(data => showResults(data, 'Users'))
        .catch(error => showResults({error: 'Error fetching users'}, 'Error'));
}

function showAddDatabaseForm() {
    document.getElementById('addDatabaseModal').style.display = 'block';
}

function hideAddDatabaseForm() {
    document.getElementById('addDatabaseModal').style.display = 'none';
    document.getElementById('addDatabaseForm').reset();
}

function showAddUserForm() {
    document.getElementById('addUserModal').style.display = 'block';
}

function hideAddUserForm() {
    document.getElementById('addUserModal').style.display = 'none';
    document.getElementById('addUserForm').reset();
}

function showCreateTableForm() {
    document.getElementById('createTableModal').style.display = 'block';
}

function hideCreateTableForm() {
    document.getElementById('createTableModal').style.display = 'none';
    document.getElementById('createTableForm').reset();
}

document.getElementById('addDatabaseForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const formData = new FormData(this);
    
    fetch('/dashboard/add-database', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formData)
    })
    .then(response => response.json())
    .then(data => {
        showResults(data, 'Add Database Result');
        hideAddDatabaseForm();
    })
    .catch(error => showResults({error: 'Error creating database'}, 'Error'));
});

document.getElementById('addUserForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const formData = new FormData(this);
    
    fetch('/dashboard/add-user', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formData)
    })
    .then(response => response.json())
    .then(data => {
        showResults(data, 'Add User Result');
        hideAddUserForm();
    })
    .catch(error => showResults({error: 'Error creating user'}, 'Error'));
});

document.getElementById('createTableForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const formData = new FormData(this);
    
    fetch('/dashboard/create-table', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formData)
    })
    .then(response => response.json())
    .then(data => {
        showResults(data, 'Create Table Result');
        hideCreateTableForm();
    })
    .catch(error => showResults({error: 'Error creating table'}, 'Error'));
});

window.addEventListener('click', function(e) {
    const modals = document.querySelectorAll('.form-modal');
    modals.forEach(modal => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
});
