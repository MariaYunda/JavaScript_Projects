$(document).ready(function() {
    let $nameError = $('#name-error');
    let $phoneError = $('#phone-error');
    let $emailError = $('#email-error');
    let $messageError = $('#message-error');
    let $submitError = $('#submit-error');

    function validateName() {
        const name = $('#contact-name').val().trim();

        if (name.length === 0) {
            $nameError.text('Name is required');
            return false;
        }
        if (!name.match(/^[A-Za-zА-Яа-яёЁ]+(?:[-\s][A-Za-zА-Яа-яёЁ]+)*$/)) {
            $nameError.text('Write full name');
            return false;
        }
        
        $nameError.html('<i class="fa-solid fa-circle-check"></i>');
        return true;
    }

    function validatePhone() {
        let phone = $('#contact-phone').val().trim();

        if (phone.length === 0) {
            $phoneError.text('Phone no is required');
            return false;
        }
        if (phone.length !== 10) {
            $phoneError.text('Phone no should be 10 digits');
            return false;
        }
        if (!phone.match(/^[0-9]{10}$/)) {
            $phoneError.text('Only digits please');
            return false;
        }
        $phoneError.html('<i class="fa-solid fa-circle-check"></i>');
        return true;
    }

    function validateEmail() {
        let email = $('#contact-email').val().trim();

        if (email.length === 0) {
            $emailError.text('Email is required');
            return false;
        }
        
        if (!email.match(/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/)) {
            $emailError.text('Email Invalid');
            return false;
        }
        
        $emailError.html('<i class="fa-solid fa-circle-check"></i>');
        return true;
    }

    function validateMessage() {
        let message = $('#contact-message').val().trim();
        let required = 30;
        let left = required - message.length;

        if (left > 0) {
            $messageError.text(left + ' more characters required');
            return false;
        }

        $messageError.html('<i class="fa-solid fa-circle-check"></i>');
        return true;
    }

    function validateForm() {
        if (!validateName() || !validatePhone() || !validateEmail() || !validateMessage()) {
            $submitError.css('display', 'block').text('Please fix error to submit');
            setTimeout(function() {
                $submitError.css('display', 'none');
            }, 3000);
            return false;
        }
        return true;
    }

    $('#contact-name').on('input', validateName);
    $('#contact-phone').on('input', validatePhone);
    $('#contact-email').on('input', validateEmail);
    $('#contact-message').on('input', validateMessage);
    $('form').on('submit', function(e) {
        if (!validateForm()) {
            e.preventDefault();
        }
    });
});