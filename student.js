// Student Portal JavaScript

// API Base URL - Update this to match your backend
const API_BASE_URL = 'http://localhost:3000/api';

// Utility function to show/hide elements
function showElement(id) {
    document.getElementById(id).style.display = 'block';
}

function hideElement(id) {
    document.getElementById(id).style.display = 'none';
}

// Utility function to show messages
function showMessage(elementId, message, type = 'info') {
    const messageElement = document.getElementById(elementId);
    messageElement.textContent = message;
    messageElement.className = `message ${type}`;
    showElement(elementId);
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
        hideElement(elementId);
    }, 5000);
}

// Load available books
async function loadAvailableBooks() {
    showElement('loading-available');
    hideElement('available-books');
    hideElement('error-available');
    
    try {
        const response = await fetch(`${API_BASE_URL}/books/available`);
        const data = await response.json();
        
        hideElement('loading-available');
        
        if (response.ok) {
            displayAvailableBooks(data);
            populateBookSelect(data);
        } else {
            document.getElementById('error-available').textContent = data.message || 'Failed to load available books';
            showElement('error-available');
        }
    } catch (error) {
        hideElement('loading-available');
        document.getElementById('error-available').textContent = 'Network error: Unable to connect to server';
        showElement('error-available');
    }
}

// Display available books
function displayAvailableBooks(books) {
    const container = document.getElementById('available-books');
    container.innerHTML = '';
    
    if (books.length === 0) {
        container.innerHTML = '<p>No available books found.</p>';
    } else {
        books.forEach(book => {
            const bookCard = document.createElement('div');
            bookCard.className = 'book-card';
            bookCard.innerHTML = `
                <h4>${book.title}</h4>
                <p><strong>Author:</strong> ${book.author}</p>
                <p><strong>Book ID:</strong> ${book.id}</p>
                <p><strong>Status:</strong> <span class="book-status status-available">Available</span></p>
                <p><strong>Borrowing Duration:</strong> ${book.borrowingDuration || 'N/A'}</p>
            `;
            container.appendChild(bookCard);
        });
    }
    
    showElement('available-books');
}

// Populate book select dropdown
function populateBookSelect(books) {
    const select = document.getElementById('book-select');
    select.innerHTML = '<option value="">Choose a book...</option>';
    
    books.forEach(book => {
        const option = document.createElement('option');
        option.value = book.id;
        option.textContent = `${book.title} by ${book.author}`;
        select.appendChild(option);
    });
}

// Load borrowing rules
async function loadBorrowingRules() {
    showElement('loading-rules');
    hideElement('borrowing-rules');
    hideElement('error-rules');
    
    try {
        const response = await fetch(`${API_BASE_URL}/borrowing-rules`);
        const data = await response.json();
        
        hideElement('loading-rules');
        
        if (response.ok) {
            displayBorrowingRules(data);
        } else {
            document.getElementById('error-rules').textContent = data.message || 'Failed to load borrowing rules';
            showElement('error-rules');
        }
    } catch (error) {
        hideElement('loading-rules');
        document.getElementById('error-rules').textContent = 'Network error: Unable to connect to server';
        showElement('error-rules');
    }
}

// Display borrowing rules
function displayBorrowingRules(rules) {
    const container = document.getElementById('borrowing-rules');
    container.innerHTML = `
        <h4>Library Borrowing Rules</h4>
        <ul>
            <li><strong>Maximum Books:</strong> ${rules.maxBooks || 'N/A'}</li>
            <li><strong>Borrowing Period:</strong> ${rules.borrowingPeriod || 'N/A'}</li>
            <li><strong>Fine per Day:</strong> ${rules.finePerDay || 'N/A'}</li>
            <li><strong>Renewal Policy:</strong> ${rules.renewalPolicy || 'N/A'}</li>
        </ul>
    `;
    showElement('borrowing-rules');
}

// Load issued books for a student
async function loadIssuedBooks() {
    const studentId = document.getElementById('student-id-issued').value.trim();
    
    if (!studentId) {
        showMessage('error-issued', 'Please enter your Student ID', 'error');
        return;
    }
    
    showElement('loading-issued');
    hideElement('issued-books');
    hideElement('error-issued');
    
    try {
        const response = await fetch(`${API_BASE_URL}/student/issued-books?studentId=${encodeURIComponent(studentId)}`);
        const data = await response.json();
        
        hideElement('loading-issued');
        
        if (response.ok) {
            displayIssuedBooks(data);
            populateReturnBookSelect(data);
        } else {
            document.getElementById('error-issued').textContent = data.message || 'Failed to load issued books';
            showElement('error-issued');
        }
    } catch (error) {
        hideElement('loading-issued');
        document.getElementById('error-issued').textContent = 'Network error: Unable to connect to server';
        showElement('error-issued');
    }
}

// Display issued books
function displayIssuedBooks(books) {
    const container = document.getElementById('issued-books');
    container.innerHTML = '';
    
    if (books.length === 0) {
        container.innerHTML = '<p>No books currently borrowed.</p>';
    } else {
        books.forEach(book => {
            const bookCard = document.createElement('div');
            bookCard.className = 'book-card';
            bookCard.innerHTML = `
                <h4>${book.title}</h4>
                <p><strong>Author:</strong> ${book.author}</p>
                <p><strong>Book ID:</strong> ${book.id}</p>
                <p><strong>Issue Date:</strong> ${book.issueDate}</p>
                <p><strong>Due Date:</strong> ${book.dueDate}</p>
                <p><strong>Status:</strong> <span class="book-status status-issued">Borrowed</span></p>
            `;
            container.appendChild(bookCard);
        });
    }
    
    showElement('issued-books');
}

// Populate return book select dropdown
function populateReturnBookSelect(books) {
    const select = document.getElementById('return-book-select');
    select.innerHTML = '<option value="">Choose a book to return...</option>';
    
    books.forEach(book => {
        const option = document.createElement('option');
        option.value = book.id;
        option.textContent = `${book.title} by ${book.author}`;
        select.appendChild(option);
    });
}

// Handle borrow request form submission
document.getElementById('borrow-form').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const studentId = document.getElementById('student-id').value.trim();
    const bookId = document.getElementById('book-select').value;
    
    if (!studentId || !bookId) {
        showMessage('borrow-message', 'Please fill in all fields', 'error');
        return;
    }
    
    const borrowBtn = document.getElementById('borrow-btn');
    borrowBtn.disabled = true;
    borrowBtn.textContent = 'Submitting...';
    
    try {
        const response = await fetch(`${API_BASE_URL}/borrow-request`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                studentId: studentId,
                bookId: bookId
            })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            showMessage('borrow-message', data.message, 'success');
            this.reset();
        } else {
            showMessage('borrow-message', data.message, 'error');
        }
    } catch (error) {
        showMessage('borrow-message', 'Network error: Unable to connect to server', 'error');
    } finally {
        borrowBtn.disabled = false;
        borrowBtn.textContent = 'Request Borrow';
    }
});

// Handle return form submission
document.getElementById('return-form').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const studentId = document.getElementById('return-student-id').value.trim();
    const bookId = document.getElementById('return-book-select').value;
    
    if (!studentId || !bookId) {
        showMessage('return-message', 'Please fill in all fields', 'error');
        return;
    }
    
    const returnBtn = document.getElementById('return-btn');
    returnBtn.disabled = true;
    returnBtn.textContent = 'Processing...';
    
    try {
        const response = await fetch(`${API_BASE_URL}/return-book`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                studentId: studentId,
                bookId: bookId
            })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            showMessage('return-message', data.message, 'success');
            this.reset();
            // Refresh issued books if student ID is available
            const issuedStudentId = document.getElementById('student-id-issued').value.trim();
            if (issuedStudentId === studentId) {
                loadIssuedBooks();
            }
        } else {
            showMessage('return-message', data.message, 'error');
        }
    } catch (error) {
        showMessage('return-message', 'Network error: Unable to connect to server', 'error');
    } finally {
        returnBtn.disabled = false;
        returnBtn.textContent = 'Return Book';
    }
});

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    loadAvailableBooks();
    loadBorrowingRules();
});