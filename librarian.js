// Librarian Portal JavaScript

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

// Load borrow requests
async function loadBorrowRequests() {
    showElement('loading-requests');
    hideElement('borrow-requests');
    hideElement('error-requests');
    
    try {
        const response = await fetch(`${API_BASE_URL}/borrow-requests`);
        const data = await response.json();
        
        hideElement('loading-requests');
        
        if (response.ok) {
            displayBorrowRequests(data);
        } else {
            document.getElementById('error-requests').textContent = data.message || 'Failed to load borrow requests';
            showElement('error-requests');
        }
    } catch (error) {
        hideElement('loading-requests');
        document.getElementById('error-requests').textContent = 'Network error: Unable to connect to server';
        showElement('error-requests');
    }
}

// Display borrow requests
function displayBorrowRequests(requests) {
    const container = document.getElementById('borrow-requests');
    container.innerHTML = '';
    
    if (requests.length === 0) {
        container.innerHTML = '<p>No pending borrow requests.</p>';
    } else {
        requests.forEach(request => {
            const requestCard = document.createElement('div');
            requestCard.className = 'request-card';
            requestCard.innerHTML = `
                <div class="request-info">
                    <h4>Request #${request.id}</h4>
                    <p><strong>Student ID:</strong> ${request.studentId}</p>
                    <p><strong>Book ID:</strong> ${request.bookId}</p>
                    <p><strong>Book Title:</strong> ${request.bookTitle || 'N/A'}</p>
                    <p><strong>Request Date:</strong> ${request.requestDate}</p>
                </div>
                <div class="request-actions">
                    <button class="btn btn-approve" onclick="approveRequest('${request.id}', '${request.studentId}', '${request.bookId}')">
                        Approve
                    </button>
                    <button class="btn btn-reject" onclick="rejectRequest('${request.id}')">
                        Reject
                    </button>
                </div>
            `;
            container.appendChild(requestCard);
        });
    }
    
    showElement('borrow-requests');
}

// Approve borrow request
async function approveRequest(requestId, studentId, bookId) {
    try {
        const response = await fetch(`${API_BASE_URL}/issue-book`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                requestId: requestId,
                studentId: studentId,
                bookId: bookId,
                issueDate: new Date().toISOString().split('T')[0]
            })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            alert(data.message);
            loadBorrowRequests(); // Refresh the requests
        } else {
            alert(data.message);
        }
    } catch (error) {
        alert('Network error: Unable to connect to server');
    }
}

// Reject borrow request
async function rejectRequest(requestId) {
    try {
        const response = await fetch(`${API_BASE_URL}/borrow-request/${requestId}`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
            }
        });
        
        const data = await response.json();
        
        if (response.ok) {
            alert(data.message);
            loadBorrowRequests(); // Refresh the requests
        } else {
            alert(data.message);
        }
    } catch (error) {
        alert('Network error: Unable to connect to server');
    }
}

// Load all issued books
async function loadIssuedBooks() {
    showElement('loading-all-issued');
    hideElement('all-issued-books');
    hideElement('error-all-issued');
    
    try {
        const response = await fetch(`${API_BASE_URL}/issued-books`);
        const data = await response.json();
        
        hideElement('loading-all-issued');
        
        if (response.ok) {
            displayAllIssuedBooks(data);
        } else {
            document.getElementById('error-all-issued').textContent = data.message || 'Failed to load issued books';
            showElement('error-all-issued');
        }
    } catch (error) {
        hideElement('loading-all-issued');
        document.getElementById('error-all-issued').textContent = 'Network error: Unable to connect to server';
        showElement('error-all-issued');
    }
}

// Display all issued books
function displayAllIssuedBooks(books) {
    const container = document.getElementById('all-issued-books');
    container.innerHTML = '';
    
    if (books.length === 0) {
        container.innerHTML = '<p>No books currently issued.</p>';
    } else {
        books.forEach(book => {
            const bookCard = document.createElement('div');
            bookCard.className = 'book-card';
            bookCard.innerHTML = `
                <h4>${book.title}</h4>
                <p><strong>Author:</strong> ${book.author}</p>
                <p><strong>Book ID:</strong> ${book.bookId}</p>
                <p><strong>Student ID:</strong> ${book.studentId}</p>
                <p><strong>Issue Date:</strong> ${book.issueDate}</p>
                <p><strong>Due Date:</strong> ${book.dueDate}</p>
                <p><strong>Status:</strong> <span class="book-status status-issued">Issued</span></p>
            `;
            container.appendChild(bookCard);
        });
    }
    
    showElement('all-issued-books');
}

// Handle issue book form submission
document.getElementById('issue-form').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const studentId = document.getElementById('issue-student-id').value.trim();
    const bookId = document.getElementById('issue-book-id').value.trim();
    const issueDate = document.getElementById('issue-date').value;
    
    if (!studentId || !bookId || !issueDate) {
        showMessage('issue-message', 'Please fill in all fields', 'error');
        return;
    }
    
    const issueBtn = document.getElementById('issue-btn');
    issueBtn.disabled = true;
    issueBtn.textContent = 'Processing...';
    
    try {
        const response = await fetch(`${API_BASE_URL}/issue-book`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                studentId: studentId,
                bookId: bookId,
                issueDate: issueDate
            })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            showMessage('issue-message', data.message, 'success');
            this.reset();
            // Set today's date as default
            document.getElementById('issue-date').value = new Date().toISOString().split('T')[0];
        } else {
            showMessage('issue-message', data.message, 'error');
        }
    } catch (error) {
        showMessage('issue-message', 'Network error: Unable to connect to server', 'error');
    } finally {
        issueBtn.disabled = false;
        issueBtn.textContent = 'Issue Book';
    }
});

// Handle librarian return form submission
document.getElementById('librarian-return-form').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const studentId = document.getElementById('return-student-id').value.trim();
    const bookId = document.getElementById('return-book-id').value.trim();
    const returnDate = document.getElementById('return-date').value;
    
    if (!studentId || !bookId || !returnDate) {
        showMessage('librarian-return-message', 'Please fill in all fields', 'error');
        return;
    }
    
    const returnBtn = document.getElementById('librarian-return-btn');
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
                bookId: bookId,
                returnDate: returnDate
            })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            showMessage('librarian-return-message', data.message, 'success');
            this.reset();
            // Set today's date as default
            document.getElementById('return-date').value = new Date().toISOString().split('T')[0];
            // Refresh issued books
            loadIssuedBooks();
        } else {
            showMessage('librarian-return-message', data.message, 'error');
        }
    } catch (error) {
        showMessage('librarian-return-message', 'Network error: Unable to connect to server', 'error');
    } finally {
        returnBtn.disabled = false;
        returnBtn.textContent = 'Process Return';
    }
});

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    // Set today's date as default for forms
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('issue-date').value = today;
    document.getElementById('return-date').value = today;
    
    // Load initial data
    loadBorrowRequests();
    loadIssuedBooks();
});