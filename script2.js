function validate(e) {
    e.preventDefault();



const email = document.getElementById('email').value;
const password = document.getElementById('password').value;
const age = document.getElementById('age').value;
const msgBox = document.getElementById('message').value;

let message = '';

if (email === '') {
    message = 'please enter an email.';
    msgBox.style.color = 'red;'
}
 else if (pass === '') {
    message = 'password must be eight characters long.';
    msgBox.style.color = 'red;'
}
else if (age === '') {
    message = 'age must be between 12 and 50.';
    msgBox.style.color = 'red;'
}

else {
    message = 'login successful'
    msgBox.style.color = 'green'
}
    msgBox.innerText = message;
  }