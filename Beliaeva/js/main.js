document.addEventListener('DOMContentLoaded', function() {
            const slides = document.querySelectorAll('.slide');
            const prevButtons = document.querySelectorAll('.prev');
            const nextButtons = document.querySelectorAll('.next');
            let currentSlide = 0;
            
            function showSlide(n) {
                slides.forEach(slide => slide.classList.remove('active'));
                currentSlide = (n + slides.length) % slides.length;
                slides[currentSlide].classList.add('active');
                
                // Update counter
                const counters = document.querySelectorAll('.slide-counter');
                counters.forEach(counter => {
                    counter.textContent = `${currentSlide + 1} / ${slides.length}`;
                });
            }
            
            prevButtons.forEach(button => {
                button.addEventListener('click', () => {
                    showSlide(currentSlide - 1);
                });
            });
            
            nextButtons.forEach(button => {
                button.addEventListener('click', () => {
                    showSlide(currentSlide + 1);
                });
            });
            
        });