document.getElementById('auth-form').addEventListener('submit', function(event) {
    event.preventDefault();
    let name = document.getElementById('user-name').value.trim();
    let password = document.getElementById('user-password').value.trim();

    let valid = true;

    clearErrors();

    if (name == '') {
        showError('nameError', 'user-name','Имя обязательно');
        valid = false;
    } else if (name.length < 3) {
        showError('nameError', 'user-name','Минимум 3 символа');
        valid = false;
    }

    if (password == '') {
        showError('passwordError', 'user-password','Пароль обязателен');
        valid = false;
    } else if (password.length < 6) {
        showError('passwordError', 'user-password','Минимум 6  символов');
        valid = false;
    } else if  (!/\d/.test(password)) {
        showError('passwordError', 'user-password','Пароль должен содержать цифры');
        valid = false;
    }

    if(valid) {
        let userData = {
            name: name,
            password: password
        }
        localStorage.setItem('user', JSON.stringify(userData));
        window.location.href = "index.html"
    }
});


document.getElementById("accept").addEventListener(`change`, function() {
   let submitBtn = document.getElementById(`submit`);

   submitBtn.classList.toggle(`clickActive`);
   submitBtn.disabled = !submitBtn.disabled;
})


function showError (elementId, fieldId, message) {
    let element = document.getElementById(elementId);
    let field = document.getElementById(fieldId);

    element.textContent = message;
    element.classList.add('show');

    field.classList.add('error-field');
}
function clearErrors() {
    let errors =  document.querySelectorAll('.error');
    let inputs = document.querySelectorAll('input');

    errors.forEach(error => {
        error.classList.remove('show');
        error.textContent = '';
    });

    inputs.forEach(input => {
        input.classList.remove('error-field');
    });
}