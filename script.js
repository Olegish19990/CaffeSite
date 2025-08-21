// Booking Form
class BookingForm {
    constructor() {
        this.form = document.getElementById('bookingForm');
        this.overlay = document.getElementById('overlay');
        this.successMessage = document.getElementById('successMessage');
        this.closeButton = document.getElementById('closeMessage');
        this.dateInput = document.getElementById('date');
        this.init();
    }

    init() {
        this.setMinDate();
        this.bindEvents();
    }

    setMinDate() {
        const today = new Date().toISOString().split('T')[0];
        this.dateInput.setAttribute('min', today);
    }

    bindEvents() {
        this.form.addEventListener('submit', this.handleSubmit.bind(this));
        this.closeButton.addEventListener('click', this.hideSuccessMessage.bind(this));
        this.overlay.addEventListener('click', this.hideSuccessMessage.bind(this));

        const phoneInput = document.getElementById('phone');
        phoneInput.addEventListener('input', this.formatPhone);

        const inputs = this.form.querySelectorAll('.booking__input, .booking__select, .booking__textarea');
        inputs.forEach(input => {
            input.addEventListener('focus', this.handleInputFocus);
            input.addEventListener('blur', this.handleInputBlur);
        });
    }

    formatPhone(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.startsWith('380')) value = value.slice(3);
        if (value.length > 0) {
            value = '+380 ' + value.replace(/(\d{2})(\d{3})(\d{2})(\d{2})/, '$1 $2 $3 $4');
        }
        e.target.value = value;
    }

    handleInputFocus(e) { e.target.style.transform = 'scale(1.02)'; }
    handleInputBlur(e) { e.target.style.transform = 'scale(1)'; }

    validateForm(formData) {
        const errors = [];
        if (!formData.get('name').trim()) errors.push("Будь ласка, введіть ваше ім'я");
        if (!formData.get('phone').trim()) errors.push('Будь ласка, введіть номер телефону');
        if (!formData.get('date')) errors.push('Будь ласка, оберіть дату відвідування');
        if (!formData.get('time')) errors.push('Будь ласка, оберіть час відвідування');
        if (!formData.get('guests')) errors.push('Будь ласка, вкажіть кількість гостей');

        const selectedDate = new Date(formData.get('date'));
        const today = new Date(); today.setHours(0,0,0,0);
        if (selectedDate < today) errors.push('Дата відвідування не може бути в минулому');

        return errors;
    }

    handleSubmit(e) {
        e.preventDefault();
        const formData = new FormData(this.form);
        const errors = this.validateForm(formData);
        if (errors.length > 0) {
            alert(errors.join('\n'));
            return;
        }

        this.showLoadingState();
        setTimeout(() => {
            this.hideLoadingState();
            this.showSuccessMessage();
            this.resetForm();
        }, 2000);
    }

    showLoadingState() {
        const btn = this.form.querySelector('.booking__button');
        btn.textContent = 'Надсилаємо...';
        btn.disabled = true; btn.style.opacity = '0.7';
    }

    hideLoadingState() {
        const btn = this.form.querySelector('.booking__button');
        btn.textContent = 'Забронювати столик';
        btn.disabled = false; btn.style.opacity = '1';
    }

    showSuccessMessage() {
        this.overlay.style.display = 'block';
        this.successMessage.style.display = 'block';
        setTimeout(() => {
            this.successMessage.style.animation = 'fadeIn 0.5s ease-out';
        }, 10);
    }

    hideSuccessMessage() {
        this.overlay.style.display = 'none';
        this.successMessage.style.display = 'none';
    }

    resetForm() { this.form.reset(); }
}


document.addEventListener('DOMContentLoaded', () => {
    new BookingForm();

 
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });

   
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.style.animation = 'fadeIn 0.8s ease-out';
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    document.querySelectorAll('.about, .booking').forEach(el => observer.observe(el));

    
    function createCoffeeBeans() {
        const beans = ['☕','🫘','☕'];
        setInterval(() => {
            const bean = document.createElement('div');
            bean.textContent = beans[Math.floor(Math.random() * beans.length)];
            bean.style.position = 'fixed';
            bean.style.top = '-50px';
            bean.style.left = Math.random() * window.innerWidth + 'px';
            bean.style.fontSize = '20px';
            bean.style.opacity = '0.3';
            bean.style.pointerEvents = 'none';
            bean.style.zIndex = '1';
            bean.style.animation = 'fall 8s linear infinite';
            document.body.appendChild(bean);
            setTimeout(() => { if (bean.parentNode) bean.remove(); }, 8000);
        }, 3000);
    }
    setTimeout(createCoffeeBeans, 2000);
});
