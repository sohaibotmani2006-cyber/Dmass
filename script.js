document.getElementById('contactForm').addEventListener('submit', function(event) {
    // Prevent the default form submission (which reloads the page)
    event.preventDefault();

    // Get the form and status elements
    const form = event.target;
    const formStatus = document.getElementById('formStatus');

    // Simple validation (though 'required' in HTML handles a lot)
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;

    if (name && email) {
        // In a real site, you'd send this data to a server here!

        // 1. Display the success message
        formStatus.style.display = 'block';

        // 2. Hide the form
        form.style.display = 'none';

        // 3. Clear the message after a few seconds (optional)
        setTimeout(() => {
            formStatus.style.display = 'none';
            form.style.display = 'block'; // Show form again
            form.reset(); // Clear inputs
        }, 5000); 

        // For demonstration, you could also log the data to the console
        console.log('Form Submitted:', {
            name: name,
            email: email,
            message: document.getElementById('message').value
        });

    } else {
        alert("Please fill in all required fields.");
    }
});
