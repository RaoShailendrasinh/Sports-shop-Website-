document.addEventListener('DOMContentLoaded', () => {
    const signUpButton = document.getElementById('signUp');
    const signInButton = document.getElementById('signIn');
    const container = document.getElementById('container');

    signUpButton.addEventListener('click', () => {
        container.classList.add("right-panel-active");
    });

    signInButton.addEventListener('click', () => {
        container.classList.remove("right-panel-active");
    });

    document.getElementById('signUpForm').addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Registration successful! Please sign in.');
        container.classList.remove("right-panel-active");
    });

    document.getElementById('signInForm').addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Login successful! Redirecting to main page...');
        window.location.href = 'index.html'; // Replace with the actual main page URL
    });
});
