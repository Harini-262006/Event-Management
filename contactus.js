document.getElementById('contactForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent default form submission

    // Get form values
    const fullName = document.getElementById('fullName').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    // Basic validation (you should add more robust validation)
    if (!fullName || !email || !message) {
        alert('Please fill in all fields.');
        return;
    }

    // Simulate sending data (replace with your actual submission logic)
    console.log('Sending message:', { fullName, email, message });

    // Show a success message or redirect
    alert('Message sent successfully!');

    // Clear form fields
    document.getElementById('contactForm').reset();
});