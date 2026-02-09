
    const form = document.getElementById('contactForm');
    const errorMsg = document.getElementById('errorMsg');
    const successMsg = document.getElementById('successMsg');

    form.addEventListener('submit', function(e){
        e.preventDefault();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const subject = document.getElementById('subject').value.trim();
        const message = document.getElementById('message').value.trim();

        const nameRegex = /^[A-Za-z\s]+$/;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if(name === '' || email === '' || subject === '' || message === ''){
            errorMsg.style.display = 'block';
            successMsg.style.display = 'none';
        } else if(!nameRegex.test(name) || !emailRegex.test(email)){
            errorMsg.style.display = 'block';
            successMsg.style.display = 'none';
        } else {
            errorMsg.style.display = 'none';
            successMsg.style.display = 'block';
            form.reset();
        }
    });


