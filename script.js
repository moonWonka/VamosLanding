document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Navegación activa con IntersectionObserver
    const sections = document.querySelectorAll('.page-section');
    const navLinks = document.querySelectorAll('.nav-link');

    const observerOptions = {
        root: null,
        rootMargin: '-50% 0px -50% 0px', // Gatilla cuando la sección está a la mitad de la pantalla
        threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Remover clase active de todos los links
                navLinks.forEach(link => link.classList.remove('active'));
                
                // Añadir clase active al link correspondiente
                const currentId = entry.target.getAttribute('id');
                const activeLink = document.querySelector(`.nav-link[href="#${currentId}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        sectionObserver.observe(section);
    });


    // 2. Animaciones al hacer scroll (Scroll Reveal)
    const revealElements = document.querySelectorAll('.scroll-reveal');

    const revealOptions = {
        root: null,
        rootMargin: '0px 0px -15% 0px', // Gatilla un poco antes de que aparezca completamente
        threshold: 0
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Dejar de observar una vez que ya apareció
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // 3. Menú móvil toggle y cierre automático
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            
            // Opcional: animar el ícono de hamburguesa
            const icon = menuToggle.querySelector('i');
            if (icon.classList.contains('fa-bars')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
            } else {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Cerrar menú móvil al hacer click
            if (navMenu && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                if (menuToggle) {
                    const icon = menuToggle.querySelector('i');
                    icon.classList.remove('fa-xmark');
                    icon.classList.add('fa-bars');
                }
            }

            const targetId = this.getAttribute('href');
            if (targetId.startsWith('#')) {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    navLinks.forEach(l => l.classList.remove('active'));
                    this.classList.add('active');
                }
            }
        });
    });

    // 4. Envío de Formulario por Web3Forms con AJAX (fetch)
    const cotizacionForm = document.getElementById('cotizacion-form');
    const formResult = document.getElementById('form-result');
    const submitBtn = document.getElementById('submit-btn');

    // Eliminar variables de moneda
    const pageAudio = document.getElementById('page-audio');
    const musicToggle = document.getElementById('music-toggle');

    function updateMusicButton(isPlaying) {
        if (!musicToggle) {
            return;
        }

        const icon = musicToggle.querySelector('i');
        if (icon) {
            icon.classList.toggle('fa-volume-high', isPlaying);
            icon.classList.toggle('fa-volume-xmark', !isPlaying);
        }

        musicToggle.setAttribute(
            'aria-label',
            isPlaying ? 'Pausar música de fondo' : 'Activar música de fondo'
        );
    }

    function tryPlayPageAudio() {
        if (!pageAudio) {
            return;
        }

        pageAudio.volume = 0.35;
        const playResult = pageAudio.play();

        if (playResult && typeof playResult.catch === 'function') {
            playResult.catch(() => {
                updateMusicButton(false);
            });
        }

        updateMusicButton(!pageAudio.paused);
    }

    if (pageAudio) {
        tryPlayPageAudio();

        const resumeAudio = () => {
            if (pageAudio.paused) {
                tryPlayPageAudio();
            }
        };

        document.addEventListener('pointerdown', resumeAudio, { once: true });
        document.addEventListener('touchstart', resumeAudio, { once: true });
        document.addEventListener('keydown', resumeAudio, { once: true });
    }

    if (musicToggle && pageAudio) {
        musicToggle.addEventListener('click', () => {
            if (pageAudio.paused) {
                pageAudio.play().catch(() => {
                    // Si el navegador bloquea la reproducción, se mantiene el botón disponible.
                });
            } else {
                pageAudio.pause();
            }

            updateMusicButton(!pageAudio.paused);
        });

        pageAudio.addEventListener('play', () => updateMusicButton(true));
        pageAudio.addEventListener('pause', () => updateMusicButton(false));
        updateMusicButton(!pageAudio.paused);
    }

    // 5. Animación de contadores numéricos
    const stats = document.querySelectorAll('.stat-number');
    let hasAnimatedStats = false;
    
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasAnimatedStats) {
                hasAnimatedStats = true;
                stats.forEach(stat => {
                    const target = +stat.getAttribute('data-target');
                    const suffix = stat.getAttribute('data-suffix');
                    const duration = 2000;
                    let startTimestamp = null;
                    const step = (timestamp) => {
                        if (!startTimestamp) startTimestamp = timestamp;
                        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
                        const current = Math.floor(progress * target);
                        
                        let displayVal = current;
                        if (target >= 1000) {
                            displayVal = (current / 1000).toFixed(3);
                        }
                        
                        stat.innerText = displayVal + suffix;
                        if (progress < 1) {
                            window.requestAnimationFrame(step);
                        } else {
                            // Ensure final value is exact
                            stat.innerText = (target >= 1000 ? (target / 1000).toFixed(3) : target) + suffix;
                        }
                    };
                    window.requestAnimationFrame(step);
                });
            }
        });
    }, { threshold: 0.5 });
    
    const statsContainer = document.querySelector('.stats-container');
    if (statsContainer) {
        statsObserver.observe(statsContainer);
    }
    
    // Test animation button
    const testAnimBtn = document.getElementById('test-anim-btn');
    if (testAnimBtn) {
        testAnimBtn.addEventListener('click', () => {
            Swal.fire({
                title: '¡Ya vamos en camino!',
                html: `
                    <div class="van-animation-container">
                        <div class="road-line"></div>
                        <img id="animated-van" src="Images/van_sprite_new_1_1784229138536.png" class="van-moving" alt="Van en camino">
                    </div>
                    <p style="margin-top: 1rem; color: #cbd5e1;">Nos pondremos en contacto a la brevedad para coordinar su requerimiento.</p>
                `,
                showConfirmButton: true,
                confirmButtonText: 'Continuar',
                confirmButtonColor: '#0ea5e9',
                background: '#1e293b',
                color: '#f8fafc',
                customClass: {
                    popup: 'swal-van-popup'
                },
                didOpen: () => {
                    const vanImg = document.getElementById('animated-van');
                    const frames = [
                        'Images/van_sprite_new_1_1784229138536.png',
                        'Images/van_sprite_new_2_1784229149582.png',
                        'Images/van_sprite_new_3_1784229159843.png'
                    ];
                    let frameIdx = 0;
                    window.vanAnimationInterval = setInterval(() => {
                        frameIdx = (frameIdx + 1) % frames.length;
                        if (vanImg) vanImg.src = frames[frameIdx];
                    }, 150); // Cambia el sprite cada 150ms
                },
                willClose: () => {
                    if (window.vanAnimationInterval) clearInterval(window.vanAnimationInterval);
                }
            });
        });
    }

    if (cotizacionForm && formResult && submitBtn) {
        cotizacionForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Evitar envíos duplicados mientras se procesa
            submitBtn.disabled = true;
            const originalBtnText = submitBtn.innerHTML;
            submitBtn.innerHTML = `<span>Enviando...</span> <i class="fa-solid fa-spinner fa-spin"></i>`;

            // Mostrar estado de carga inicial en la alerta
            formResult.style.display = "block";
            formResult.style.backgroundColor = "#e2e8f0";
            formResult.style.color = "#334155";
            formResult.style.border = "1px solid #cbd5e1";
            formResult.textContent = "Procesando su solicitud...";

            const formData = new FormData(cotizacionForm);

            fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: {
                    'Accept': 'application/json'
                },
                body: formData
            })
            .then(async (response) => {
                let json = await response.json();
                if (response.status == 200) {
                    // Éxito — mostrar animación de van en movimiento
                    formResult.style.display = "none";
                    cotizacionForm.reset();
                    Swal.fire({
                        title: '¡Ya vamos en camino!',
                        html: `
                            <div class="van-animation-container">
                                <div class="road-line"></div>
                                <img id="animated-van-submit" src="Images/van_sprite_new_1_1784229138536.png" class="van-moving" alt="Van en camino">
                            </div>
                            <p style="margin-top: 1rem; color: #cbd5e1;">Nos pondremos en contacto a la brevedad para coordinar su requerimiento.</p>
                        `,
                        showConfirmButton: true,
                        confirmButtonText: 'Continuar',
                        confirmButtonColor: '#0ea5e9',
                        background: '#1e293b',
                        color: '#f8fafc',
                        customClass: {
                            popup: 'swal-van-popup'
                        },
                        didOpen: () => {
                            const vanImg = document.getElementById('animated-van-submit');
                            const frames = [
                                'Images/van_sprite_new_1_1784229138536.png',
                                'Images/van_sprite_new_2_1784229149582.png',
                                'Images/van_sprite_new_3_1784229159843.png'
                            ];
                            let frameIdx = 0;
                            window.vanSubmitAnimationInterval = setInterval(() => {
                                frameIdx = (frameIdx + 1) % frames.length;
                                if (vanImg) vanImg.src = frames[frameIdx];
                            }, 150);
                        },
                        willClose: () => {
                            if (window.vanSubmitAnimationInterval) clearInterval(window.vanSubmitAnimationInterval);
                        }
                    });
                } else {
                    // Error de la API de Web3Forms (ej. clave inválida)
                    console.log(response);
                    formResult.style.backgroundColor = "#f8d7da";
                    formResult.style.color = "#842029";
                    formResult.style.border = "1px solid #f5c2c7";
                    formResult.innerHTML = `<strong>⚠️ Error al enviar:</strong> ${json.message || "Por favor intente nuevamente."}`;
                }
            })
            .catch(error => {
                // Error de red
                console.log(error);
                formResult.style.backgroundColor = "#f8d7da";
                formResult.style.color = "#842029";
                formResult.style.border = "1px solid #f5c2c7";
                formResult.innerHTML = "<strong>⚠️ Error de conexión:</strong> No pudimos conectar con el servidor. Inténtelo más tarde.";
            })
            .then(() => {
                // Restaurar botón
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;
                
                // Ocultar el mensaje de error automáticamente después de 6 segundos
                setTimeout(() => {
                    formResult.style.display = "none";
                }, 6000);
            });
        });
    }
});