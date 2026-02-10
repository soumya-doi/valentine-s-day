const yesButton = document.getElementById('yesButton');

const noButton = document.getElementById('noButton');

const container = document.querySelector('.container');

noButton.addEventListener('mouseover', () => {

    // Generate random positions within the container bounds

    const containerRect = container.getBoundingClientRect();

    const buttonRect = noButton.getBoundingClientRect();

    // Calculate maximum top and left to keep button inside

    const maxTop = containerRect.height - buttonRect.height;

    const maxLeft = containerRect.width - buttonRect.width;

    // Get a random position

    const randomTop = Math.floor(Math.random() * maxTop);

    const randomLeft = Math.floor(Math.random() * maxLeft);

    // Apply new positions

    noButton.style.position = 'absolute';

    noButton.style.top = `${randomTop}px`;

    noButton.style.left = `${randomLeft}px`;

});

yesButton.addEventListener('click', () => {

    // Change the content when 'Yes' is clicked

    container.innerHTML = '<h1>Yay! I knew you\'d say yes! ❤️</h1><p>Happy Valentine\'s Day! 🎉</p>';

    // Optional: add confetti or other animations (requires additional libraries or CSS animations)

});
 