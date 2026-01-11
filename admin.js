// Administrator Portal JavaScript

// API Base URL - Update this to match your backend
const API_BASE_URL = 'http://localhost:3000/api';

// Utility function to show/hide elements
function showElement(id) {
    document.getElementById(id).style.display = 'block';
}

function hideElement(id) {
    document.getElementById(id).style.display = 'none';
}

// Load all students
async function loadStudents() {
    showElement('loading-students');
    hideElement('students-container');
    hideElement('error-students');
    
    try {
        const response = await fetch(`${API_BASE_URL}/admin/students`);
        const data = await response.json();
        
        hideElement('loading-students');
        
        if (response.ok) {
            displayStudents(data);
        } else {
            document.getElementById('error-students').textContent = data.message || 'Failed to load students';
            showElement('error-students');
        }
    } catch (error) {
        hideElement('loading-students');
        document.getElementById('error-students').textContent = 'Network error: Unable to connect to server';
        showElement('error-students');
    }
}

// Display students data
function displayStudents(students) {
    const container = document.getElementById('students-container');
    
    if (students.length === 0) {
        container.innerHTML = '<p>No students found.</p>';
    } else {
        const table = document.createElement('table');
        table.className = 'data-table';
        
        // Create table header
        const thead = document.createElement('thead');
        thead.innerHTML = `
            <tr>
                <th>Student ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Registration Date</th>
                <th>Books Borrowed</th>
            </tr>
        `;
        table.appendChild(thead);
        
        // Create table body
        const tbody = document.createElement('tbody');
        students.forEach(student => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${student.studentId}</td>
                <td>${student.name}</td>
                <td>${student.email}</td>
                <td>${student.department || 'N/A'}</td>
                <td>${student.registrationDate || 'N/A'}</td>
                <td>${student.booksBorrowed || 0}</td>
            `;
            tbody.appendChild(row);
        });
        table.appendChild(tbody);
        
        container.innerHTML = '';
        container.appendChild(table);
    }
    
    showElement('students-container');
}

// Load all books
async function loadBooks() {
    showElement('loading-books');
    hideElement('books-container');
    hideElement('error-books');
    
    try {
        const response = await fetch(`${API_BASE_URL}/admin/books`);
        const data = await response.json();
        
        hideElement('loading-books');
        
        if (response.ok) {
            displayBooks(data);
        } else {
            document.getElementById('error-books').textContent = data.message || 'Failed to load books';
            showElement('error-books');
        }
    } catch (error) {
        hideElement('loading-books');
        document.getElementById('error-books').textContent = 'Network error: Unable to connect to server';
        showElement('error-books');
    }
}

// Display books data
function displayBooks(books) {
    const container = document.getElementById('books-container');
    
    if (books.length === 0) {
        container.innerHTML = '<p>No books found.</p>';
    } else {
        const table = document.createElement('table');
        table.className = 'data-table';
        
        // Create table header
        const thead = document.createElement('thead');
        thead.innerHTML = `
            <tr>
                <th>Book ID</th>
                <th>Title</th>
                <th>Author</th>
                <th>ISBN</th>
                <th>Category</th>
                <th>Status</th>
                <th>Added Date</th>
            </tr>
        `;
        table.appendChild(thead);
        
        // Create table body
        const tbody = document.createElement('tbody');
        books.forEach(book => {
            const row = document.createElement('tr');
            const statusClass = book.status === 'available' ? 'status-available' : 'status-issued';
            row.innerHTML = `
                <td>${book.id}</td>
                <td>${book.title}</td>
                <td>${book.author}</td>
                <td>${book.isbn || 'N/A'}</td>
                <td>${book.category || 'N/A'}</td>
                <td><span class="book-status ${statusClass}">${book.status}</span></td>
                <td>${book.addedDate || 'N/A'}</td>
            `;
            tbody.appendChild(row);
        });
        table.appendChild(tbody);
        
        container.innerHTML = '';
        container.appendChild(table);
    }
    
    showElement('books-container');
}

// Load all issued records
async function loadIssuedRecords() {
    showElement('loading-records');
    hideElement('records-container');
    hideElement('error-records');
    
    try {
        const response = await fetch(`${API_BASE_URL}/admin/issued-records`);
        const data = await response.json();
        
        hideElement('loading-records');
        
        if (response.ok) {
            displayIssuedRecords(data);
        } else {
            document.getElementById('error-records').textContent = data.message || 'Failed to load issued records';
            showElement('error-records');
        }
    } catch (error) {
        hideElement('loading-records');
        document.getElementById('error-records').textContent = 'Network error: Unable to connect to server';
        showElement('error-records');
    }
}

// Display issued records data
function displayIssuedRecords(records) {
    const container = document.getElementById('records-container');
    
    if (records.length === 0) {
        container.innerHTML = '<p>No issued records found.</p>';
    } else {
        const table = document.createElement('table');
        table.className = 'data-table';
        
        // Create table header
        const thead = document.createElement('thead');
        thead.innerHTML = `
            <tr>
                <th>Record ID</th>
                <th>Student ID</th>
                <th>Student Name</th>
                <th>Book ID</th>
                <th>Book Title</th>
                <th>Issue Date</th>
                <th>Due Date</th>
                <th>Return Date</th>
                <th>Status</th>
                <th>Fine</th>
            </tr>
        `;
        table.appendChild(thead);
        
        // Create table body
        const tbody = document.createElement('tbody');
        records.forEach(record => {
            const row = document.createElement('tr');
            const statusClass = record.status === 'returned' ? 'status-available' : 'status-issued';
            row.innerHTML = `
                <td>${record.id}</td>
                <td>${record.studentId}</td>
                <td>${record.studentName || 'N/A'}</td>
                <td>${record.bookId}</td>
                <td>${record.bookTitle || 'N/A'}</td>
                <td>${record.issueDate}</td>
                <td>${record.dueDate}</td>
                <td>${record.returnDate || 'Not Returned'}</td>
                <td><span class="book-status ${statusClass}">${record.status}</span></td>
                <td>${record.fine ? `₹${record.fine}` : '₹0'}</td>
            `;
            tbody.appendChild(row);
        });
        table.appendChild(tbody);
        
        container.innerHTML = '';
        container.appendChild(table);
    }
    
    showElement('records-container');
}

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    // Load all data on page load
    loadStudents();
    loadBooks();
    loadIssuedRecords();
});