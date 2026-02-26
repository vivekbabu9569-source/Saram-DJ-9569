// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Open Login Modal
function openLoginModal() {
    document.getElementById('loginModal').style.display = 'block';
}

// Close Login Modal
function closeLoginModal() {
    document.getElementById('loginModal').style.display = 'none';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('loginModal');
    if (event.target == modal) {
        modal.style.display = 'none';
    }
}

// Handle Login Form Submission
function handleLogin(event) {
    event.preventDefault();

    const formData = {
        name: document.getElementById('name').value,
        phone: document.getElementById('phone').value,
        email: document.getElementById('email').value,
        address: document.getElementById('address').value
    };

    // Store user data in localStorage
    localStorage.setItem('userData', JSON.stringify(formData));

    alert('Registration Successful! Welcome ' + formData.name);
    closeLoginModal();

    // Reset form
    document.getElementById('loginForm').reset();
}

// Book Service Function
function bookService(serviceType) {
    const userData = localStorage.getItem('userData');

    if (!userData) {
        alert('Please login/register first to book a service!');
        openLoginModal();
        return;
    }

    const user = JSON.parse(userData);
    const message = `Hello Sargam DJ,%0A%0AI want to book ${serviceType} service.%0A%0AName: ${user.name}%0APhone: ${user.phone}%0AEmail: ${user.email}%0AAddress: ${user.address}`;

    window.open(`https://wa.me/919569510475?text=${message}`, '_blank');
}

// Add scroll effect to navbar
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'linear-gradient(135deg, #5568d3 0%, #6a3f8f 100%)';
    } else {
        navbar.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
    }
});

// Check if user is logged in and update UI
window.addEventListener('load', function() {
    const userData = localStorage.getItem('userData');
    if (userData) {
        const user = JSON.parse(userData);
        const loginBtn = document.querySelector('.login-btn');
        loginBtn.innerHTML = `<i class="fas fa-user-check"></i> ${user.name}`;
    }
});