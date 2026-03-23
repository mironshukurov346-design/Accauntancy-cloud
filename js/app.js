const contactBtn = document.getElementById('loginBtn'); // Login tugmasi Contact Formni chaqiradi
const contactCard = document.getElementById('contactCard');
const closeContact = document.getElementById('closeContact');

contactBtn.addEventListener('click', () => {
    contactCard.classList.remove('hidden');
});


closeContact.addEventListener('click', () => {
    contactCard.classList.add('hidden');
});


contactCard.addEventListener('click', (e) => {
    if (e.target === contactCard) {
        contactCard.classList.add('hidden');
    }
});
