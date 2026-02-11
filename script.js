// Wait for the DOM to load
document.addEventListener('DOMContentLoaded', () => {
    
    // Select all buttons
    const buttons = document.querySelectorAll('.btn-pill');
    
    // Add click event to buttons
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Simple interaction for now
            alert('Event registration clicked!');
            
            // Change button style to show feedback
            btn.style.backgroundColor = '#1a1a1a';
        });
    });

    // Console log to check connection
    console.log('Events V2 script loaded successfully.');
});