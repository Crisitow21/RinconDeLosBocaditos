// Rincón de los Bocaditos - JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Actualizar año en el footer
    const yearElement = document.getElementById('y');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // Smooth scrolling para enlaces internos
    const internalLinks = document.querySelectorAll('a[href^="#"]');
    internalLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Efecto de parallax suave en el hero
    const hero = document.querySelector('.hero');
    if (hero) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            hero.style.transform = `translateY(${rate}px)`;
        });
    }

    // Animación de entrada para las tarjetas del menú
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Aplicar animación a las tarjetas
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });

    // Efecto hover mejorado para las tarjetas
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Validación y envío de formulario de contacto (si existe)
    const contactForm = document.querySelector('form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Aquí puedes agregar lógica para enviar el formulario
            // Por ejemplo, enviar a WhatsApp o email
            const formData = new FormData(this);
            const message = `Hola! Me interesa hacer un pedido:\n\n`;
            
            // Redirigir a WhatsApp con el mensaje
            const whatsappUrl = `https://wa.me/593985976502?text=${encodeURIComponent(message)}`;
            window.open(whatsappUrl, '_blank');
        });
    }

    // Contador animado para estadísticas (si las hay)
    function animateCounter(element, target, duration = 2000) {
        let start = 0;
        const increment = target / (duration / 16);
        
        function updateCounter() {
            start += increment;
            if (start < target) {
                element.textContent = Math.floor(start);
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target;
            }
        }
        
        updateCounter();
    }

    // Activar contadores cuando sean visibles
    const counters = document.querySelectorAll('[data-counter]');
    const counterObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.dataset.counter);
                animateCounter(entry.target, target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => {
        counterObserver.observe(counter);
    });

    // Lazy loading para imágenes
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => {
        imageObserver.observe(img);
    });

    // Botón de scroll to top
    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';
    scrollToTopBtn.className = 'scroll-to-top';
    scrollToTopBtn.style.cssText = `
        position: fixed;
        bottom: 90px;
        right: 20px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: var(--primary-gold);
        color: var(--cream);
        border: none;
        font-size: 18px;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 50;
        box-shadow: var(--shadow-medium);
    `;
    
    document.body.appendChild(scrollToTopBtn);

    // Mostrar/ocultar botón scroll to top
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.style.opacity = '1';
            scrollToTopBtn.style.visibility = 'visible';
        } else {
            scrollToTopBtn.style.opacity = '0';
            scrollToTopBtn.style.visibility = 'hidden';
        }
    });

    // Funcionalidad del botón scroll to top
    scrollToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Efecto de typing para el título principal
    const titleElement = document.querySelector('.title');
    if (titleElement) {
        const originalText = titleElement.textContent;
        titleElement.textContent = '';
        
        let i = 0;
        function typeWriter() {
            if (i < originalText.length) {
                titleElement.textContent += originalText.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            }
        }
        
        // Iniciar efecto de typing después de un pequeño delay
        setTimeout(typeWriter, 500);
    }

    // Preloader (opcional)
    window.addEventListener('load', function() {
        const preloader = document.querySelector('.preloader');
        if (preloader) {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 500);
        }
    });

    // Galería horizontal con efecto crossover
    let currentSlide = 0;
    let autoPlayInterval;
    const slides = document.querySelectorAll('.gallery-item');
    const totalSlides = slides.length;
    const slider = document.getElementById('gallerySlider');
    // Detectar cuántas imágenes mostrar según el tamaño de pantalla
    function getSlidesPerView() {
        if (window.innerWidth <= 480) {
            return 2; // 2 imágenes en móvil
        } else if (window.innerWidth <= 768) {
            return 3; // 3 imágenes en tablet
        } else {
            return 4; // 4 imágenes en desktop
        }
    }
    
    let slidesPerView = getSlidesPerView();
    
    // Generar dots dinámicamente basados en grupos de imágenes
    const dotsContainer = document.getElementById('galleryDots');
    if (dotsContainer) {
        // Calcular cuántos grupos hay
        const totalGroups = Math.ceil(totalSlides / slidesPerView);
        
        for (let i = 0; i < totalGroups; i++) {
            const dot = document.createElement('div');
            dot.className = 'gallery-dot';
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(i));
            dotsContainer.appendChild(dot);
        }
    }
    
    function updateGallery() {
        if (!slides.length) return;
        
        // Quitar efecto de desvanecimiento - todas las imágenes se ven normales
        slides.forEach((slide, index) => {
            slide.classList.remove('active');
            slide.style.opacity = '1';
            slide.style.transform = 'scale(1)';
            slide.style.zIndex = '1';
        });
        
        // Activar slide actual
        slides[currentSlide].classList.add('active');
        slides[currentSlide].style.zIndex = '2';
        
        // Actualizar dots basados en grupos
        const dots = document.querySelectorAll('.gallery-dot');
        const currentGroup = Math.floor(currentSlide / slidesPerView);
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentGroup);
        });
        
        // Mover el slider para mostrar 4 imágenes completas
        if (slider) {
            const containerWidth = slider.parentElement.offsetWidth;
            const slideWidth = containerWidth / slidesPerView; // Ancho de cada slide
            const translateX = -(currentSlide * slideWidth);
            
            // Limitar el scroll para que no se pueda ir más allá de las imágenes
            const maxTranslate = 0;
            const minTranslate = -((totalSlides - slidesPerView) * slideWidth);
            const limitedTranslateX = Math.max(minTranslate, Math.min(maxTranslate, translateX));
            
            slider.style.transform = `translateX(${limitedTranslateX}px)`;
        }
    }
    
    function goToSlide(groupIndex) {
        // Convertir índice de grupo a índice de slide
        currentSlide = groupIndex * slidesPerView;
        updateGallery();
        resetAutoPlay();
    }
    
    function changeSlide(direction) {
        const maxSlide = totalSlides - slidesPerView;
        
        if (direction > 0) {
            // Avanzar
            currentSlide = Math.min(currentSlide + 1, maxSlide);
        } else {
            // Retroceder
            currentSlide = Math.max(currentSlide - 1, 0);
        }
        
        updateGallery();
        resetAutoPlay();
    }
    
    function resetAutoPlay() {
        clearInterval(autoPlayInterval);
        autoPlayInterval = setInterval(() => {
            changeSlide(1);
        }, 4000);
    }
    
    // Pausar auto-play al hacer hover
    const galleryContainer = document.querySelector('.gallery-container');
    if (galleryContainer) {
        galleryContainer.addEventListener('mouseenter', () => {
            clearInterval(autoPlayInterval);
        });
        galleryContainer.addEventListener('mouseleave', () => {
            resetAutoPlay();
        });
    }
    
    // Redimensionar ventana
    window.addEventListener('resize', () => {
        slidesPerView = getSlidesPerView();
        updateGallery();
    });
    
    // Inicializar galería
    if (slides.length > 0) {
        updateGallery();
        resetAutoPlay();
    }
    
    // Hacer funciones globales para los botones
    window.changeSlide = changeSlide;
    window.goToSlide = goToSlide;

    // Modal para ver imágenes en tamaño completo
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImage');
    const modalCaption = document.getElementById('modalCaption');
    const modalClose = document.querySelector('.modal-close');

    // Hacer las imágenes de la galería clickeables
    slides.forEach((slide, index) => {
        const img = slide.querySelector('img');
        if (img) {
            img.addEventListener('click', () => {
                modal.style.display = 'block';
                modalImg.src = img.src;
                modalCaption.textContent = img.alt;
                document.body.style.overflow = 'hidden';
            });
        }
    });

    // Cerrar modal
    if (modalClose) {
        modalClose.addEventListener('click', () => {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    }

    // Cerrar modal al hacer clic fuera de la imagen
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // Cerrar modal con tecla Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // Mensaje de bienvenida en consola
    console.log('%c🍞 Rincón de los Bocaditos 🍞', 'color: #E91E63; font-size: 20px; font-weight: bold;');
    console.log('%c¡Gracias por visitar nuestra página!', 'color: #4A148C; font-size: 14px;');
    console.log('%cPara pedidos: WhatsApp 0985976502', 'color: #25D366; font-size: 12px;');

    // Mobile menu toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const mainMenu = document.getElementById('mainMenu');

    if (menuToggle && mainMenu) {
        menuToggle.addEventListener('click', function() {
            const isOpen = mainMenu.classList.toggle('mobile-open');
            // Update aria-expanded for accessibility
            this.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
            // Toggle visual state for hamburger -> X
            this.classList.toggle('open', isOpen);
        });

        // Close menu when any link inside is clicked (mobile)
        const menuLinks = mainMenu.querySelectorAll('a');
        menuLinks.forEach(link => {
            link.addEventListener('click', function() {
                if (mainMenu.classList.contains('mobile-open')) {
                    mainMenu.classList.remove('mobile-open');
                    menuToggle.classList.remove('open');
                    menuToggle.setAttribute('aria-expanded', 'false');
                }
            });
        });
    }
});
