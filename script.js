// script.js (FIXED VERSION)

// Run JS only after HTML is fully loaded
document.addEventListener('DOMContentLoaded', () => {

    // Smooth scrolling for navigation links
    document.querySelectorAll('nav a').forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Change navbar style on scroll
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (!nav) return;
        if (window.scrollY > 50) {
            nav.style.background = '#000';
        } else {
            nav.style.background = '#222';
        }
    });

    // Typewriter effect for header text
    const headerPara = document.querySelector('header p');
    if (headerPara) {
        const text = "B.Tech AIML Student | Aspiring AI Engineer";
        let index = 0;
        headerPara.textContent = "";

        function typeEffect() {
            if (index < text.length) {
                headerPara.textContent += text.charAt(index);
                index++;
                setTimeout(typeEffect, 80);
            }
        }
        typeEffect();
    }

    // Card hover animation
    document.querySelectorAll('.card').forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'scale(1.03)';
            card.style.transition = 'transform 0.3s';
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'scale(1)';
        });
    });

    // Resume button action
    const resumeBtn = document.querySelector('#contact button');
    if (resumeBtn) {
        resumeBtn.addEventListener('click', () => {
            alert('Resume download feature coming soon!');
        });
    }

    // Email click interaction
    const emailPara = document.querySelector('#contact p');
    if (emailPara) {
        emailPara.addEventListener('click', () => {
            alert('Thanks for reaching out! 😊');
        });
    }

});