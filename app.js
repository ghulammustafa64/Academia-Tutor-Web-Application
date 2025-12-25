document.addEventListener('DOMContentLoaded', () => {

    const menuToggle = document.getElementById('mobile-menu');
    const navList = document.getElementById('nav-list');

    menuToggle.addEventListener('click', () => {
        navList.classList.toggle('active');
    });

    const modal = document.getElementById('profileModal');
    const closeBtn = document.getElementById('closeBtn');
    const tutorBtns = document.querySelectorAll('.btn-profile-view');

    tutorBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const card = btn.closest('.tutor-card-item');
            
            document.getElementById('m-name').innerText = card.dataset.name;
            document.getElementById('m-sub').innerText = card.dataset.sub;
            document.getElementById('m-rate').innerText = card.dataset.rate;
            document.getElementById('m-price').innerText = card.dataset.price;
            document.getElementById('m-img').src = card.dataset.img;

            modal.style.display = 'flex';
        });
    });

    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    const revealItems = document.querySelectorAll('.step-card, .sub-pill, .tutor-card-item, .plan-card');
    
    revealItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(40px)';
        item.style.transition = 'all 0.8s ease-out';
        scrollObserver.observe(item);
    });

});