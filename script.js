document.addEventListener('DOMContentLoaded', function() {
    const passwordInput = document.querySelector('input[type="password"]');
    const lockIcon = document.querySelector('.lock-icon');
    const eyeIcon = document.querySelector('.eye-icon');
    
    // Show eye icon and hide lock icon when password field is focused or has content
    passwordInput.addEventListener('input', function() {
        if (this.value.length > 0) {
            lockIcon.style.display = 'none';
            eyeIcon.style.display = 'block';
        } else {
            lockIcon.style.display = 'block';
            eyeIcon.style.display = 'none';
        }
    });
    
    // Toggle password visibility when eye icon is clicked
    eyeIcon.addEventListener('click', function() {
        if (passwordInput.type === 'password') {
            passwordInput.type = 'text';
            this.querySelector('i').className = 'ri-eye-off-line';
        } else {
            passwordInput.type = 'password';
            this.querySelector('i').className = 'ri-eye-line';
        }
    });
    
    // Handle focus events
    passwordInput.addEventListener('focus', function() {
        if (this.value.length > 0) {
            lockIcon.style.display = 'none';
            eyeIcon.style.display = 'block';
        }
    });
    
    passwordInput.addEventListener('blur', function() {
        if (this.value.length === 0) {
            lockIcon.style.display = 'block';
            eyeIcon.style.display = 'none';
        }
    });
});