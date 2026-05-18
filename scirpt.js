// ---- Mobile Menu Toggle ----
const menuToggle = document.getElementById('menuToggle');
const nav = document.querySelector('.nav');

menuToggle.addEventListener('click', () => {
    nav.classList.toggle('open');
});

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('open');
    });
});

// ---- Fleet Data ----
const cars = [
    {
        name: 'Toyota Avanza',
        type: 'MPV – 7 Seats',
        price: 350000,
        img: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=600&q=80',
    },
    {
        name: 'Honda Brio',
        type: 'Hatchback – 5 Seats',
        price: 250000,
        img: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&q=80',
    },
    {
        name: 'Toyota Fortuner',
        type: 'SUV – 7 Seats',
        price: 650000,
        img: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600&q=80',
    },
    {
        name: 'Mitsubishi Pajero',
        type: 'SUV – 7 Seats',
        price: 700000,
        img: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&q=80',
    },
    {
        name: 'Toyota Camry',
        type: 'Sedan – 5 Seats',
        price: 500000,
        img: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=600&q=80',
    },
    {
        name: 'Hyundai H-1',
        type: 'Minibus – 12 Seats',
        price: 800000,
        img: 'https://images.unsplash.com/photo-1570733117311-d990c3816ccf?w=600&q=80',
    },
];

// ---- Render Car Cards ----
const carGrid = document.getElementById('carGrid');

cars.forEach(car => {
    const card = document.createElement('div');
    card.className = 'car-card';

    card.innerHTML = `
        <img src="${car.img}" alt="${car.name}">
        <div class="car-card-body">
            <h3>${car.name}</h3>
            <p class="car-type">${car.type}</p>
            <p class="car-price">Rp ${car.price.toLocaleString('id-ID')} <span>/ day</span></p>
            <button class="btn btn-primary rent-btn">Rent Now</button>
        </div>
    `;

    carGrid.appendChild(card);
});

// ---- Toast Notification ----
function showToast(message) {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);

    requestAnimationFrame(() => {
        toast.classList.add('show');
    });

    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ---- Rent Button Handler ----
document.addEventListener('click', e => {
    if (e.target.classList.contains('rent-btn')) {
        const name = e.target.closest('.car-card-body').querySelector('h3').textContent;
        showToast(`✅ "${name}" added to your booking request!`);
    }
});

// ---- Booking Form Handler ----
document.getElementById('bookingForm').addEventListener('submit', e => {
    e.preventDefault();
    showToast('✅ Booking search submitted! We\'ll contact you soon.');
    e.target.reset();
});

// ---- Contact Form Handler ----
document.getElementById('contactForm').addEventListener('submit', e => {
    e.preventDefault();
    showToast('✅ Message sent! We\'ll get back to you shortly.');
    e.target.reset();
});
