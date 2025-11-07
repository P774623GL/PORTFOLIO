// Login and Registration handling using localStorage (demo)
document.getElementById('loginForm')?.addEventListener('submit', function(event) {
    event.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const storedPassword = localStorage.getItem(email);
    if(storedPassword && storedPassword === password) {
        alert('Login successful');
        window.location.href = 'about.html'; // Redirect after login
    } else {
        alert('Invalid credentials');
    }
});
document.getElementById('registerForm')?.addEventListener('submit', function(event) {
    event.preventDefault();
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    if(localStorage.getItem(email)) {
        alert('User already registered');
    } else {
        localStorage.setItem(email, password);
        alert('Registration successful');
    }
});

// Slider for samples
const slides = document.querySelectorAll('.slide');
let currentSlide = 0;
document.querySelector('.next')?.addEventListener('click', () => {
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
});
document.querySelector('.prev')?.addEventListener('click', () => {
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
});

// Resume upload simulation
const uploadForm = document.getElementById('uploadForm');
uploadForm?.addEventListener('submit', function(event) {
    event.preventDefault();
    const fileInput = document.getElementById('resumeFile');
    if(fileInput.files.length > 0) {
        alert('Resume uploaded successfully: ' + fileInput.files[0].name);
        // Real implementation should send file to backend
    } else {
        alert('Please select a file');
    }
});
