const registerForm = document.getElementById('registerForm');

registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
});

// collect the form data
const fullName = document.getElementById('fullName').value;
const email = document.getElementById('email').value;
const password = document.getElementById('password').value;
const confirmPassword = document.getElementById('confirmPassword').value;

if (password !== confirmPassword) {
    alert("Passwords do not match!");
    return;
}

// sending the data to the server or
// send the info to express server using fetch API

const response = await fetch('/register', {
    mmethod: 'POST',
    headers: {
        'Content-Type': 'applicatioon/json'
    },
    body: JSON.strinngify({
        fullName,
        email,
        password
    })
});

const result = await response.json();

alert(result.message);