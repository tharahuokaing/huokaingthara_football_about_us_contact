// Toggle Language Functionality between English and Khmer
let currentLang = 'en';

function toggleLanguage() {
    const enElements = document.querySelectorAll('.en-text');
    const khElements = document.querySelectorAll('.kh-text');
    const langBtn = document.getElementById('lang-btn');

    if (currentLang === 'en') {
        enElements.forEach(el => el.style.display = 'none');
        khElements.forEach(el => el.style.display = 'block');
        langBtn.innerHTML = '🇬🇧 English';
        document.documentElement.lang = 'km';
        currentLang = 'kh';
    } else {
        enElements.forEach(el => el.style.display = 'block');
        khElements.forEach(el => el.style.display = 'none');
        langBtn.innerHTML = '🇰🇭 ខ្មែរ';
        document.documentElement.lang = 'en';
        currentLang = 'en';
    }
}

// Handle Contact Form Submission
function handleContactSubmit(event) {
    event.preventDefault();

    const fullName = document.getElementById('full-name').value.trim();
    const contactInfo = document.getElementById('contact-info').value.trim();
    const topic = document.getElementById('topic').value;
    const message = document.getElementById('message').value.trim();

    console.log('=== HUOKAING THARA FC CONTACT SUBMISSION ===', {
        language: currentLang,
        fullName,
        contactInfo,
        topic,
        message
    });

    const form = document.getElementById('contact-form');
    const confirmation = document.getElementById('submit-confirmation');
    if (form) form.style.display = 'none';
    if (confirmation) confirmation.style.display = 'block';
}

// Reset Contact Form
function resetContactForm() {
    const form = document.getElementById('contact-form');
    const confirmation = document.getElementById('submit-confirmation');
    if (form) {
        form.reset();
        form.style.display = 'block';
    }
    if (confirmation) {
        confirmation.style.display = 'none';
    }
}
