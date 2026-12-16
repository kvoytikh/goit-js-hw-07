const loginForm = document.querySelector('.login-form');

loginForm.addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent the default form submission behavior

    const formData = new FormData(loginForm);

    const email = formData.get("email");
    const password = formData.get("password");


    if (email.trim() === '' || password.trim() === '') {
        alert('All form fields must be filled in');
    } else {
        loginForm.reset(); // Reset the form fields after successful submission
        console.log({
            email: email,
            password: password
        });
    }
})
