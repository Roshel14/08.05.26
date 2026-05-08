
    (function() {
        // ============================================================
        // ========== 🎵 CONFIGURACIÓN DE TUS CANCIONES AQUÍ 🎵 ==========
        // ============================================================
        // INSTRUCCIONES:
        // 1. Coloca tus canciones en la carpeta "music" (crea una carpeta junto al HTML)
        // 2. O usa enlaces de internet (Dropbox, Google Drive, etc.)
        // 3. Reemplaza las URLs de abajo con las rutas de TUS canciones
        // 
        // FORMATOS SOPORTADOS: .mp3, .ogg, .wav
        // ============================================================
        
        const SONG_FOR_SECTION1 = "musica/kapo.mp3";    // Canción para la sección 1 (Abrir Corazón)
        const SONG_FOR_SECTION2 = "musica/kapo.mp3";       // Canción para la sección 2 (Siguiente sorpresa)
        const SONG_FOR_SECTION3 = "musica/kapo.mp3";        // Canción para la sección 3 (Acepto con todo mi amor)
        const SONG_FOR_SECTION4 = "musica/kapo.mp3";   // Canción para la sección 4 (Celebración final)
        const SONG_FOR_SPLASH = "musica/kapo.mp3";     // Canción opcional para el splash (si quieres)
        
        // Si no quieres música en alguna sección, déjalo como cadena vacía: ""
        // Ejemplo: const SONG_FOR_SECTION2 = "";
        
        // ========== PARA USAR ENLACES DE INTERNET ==========
        // Ejemplo: const SONG_FOR_SECTION1 = "https://tu-servidor.com/cancion1.mp3";
        // NOTA: Asegúrate que los enlaces sean DIRECTOS (terminen en .mp3, .ogg, etc.)
        
        // ============================================================
        
        // Variables globales de audio
        let currentAudio = null;
        let currentSectionMusic = 0;
        
        // Función para reproducir música según la sección
        function playMusicForSection(sectionNumber) {
            // Si ya estamos en la misma sección y la música sigue, no hacer nada
            if (currentSectionMusic === sectionNumber && currentAudio && !currentAudio.paused) {
                return;
            }
            
            // Detener música actual
            if (currentAudio) {
                currentAudio.pause();
                currentAudio.currentTime = 0;
                currentAudio = null;
            }
            
            // Seleccionar canción según la sección
            let songUrl = "";
            switch(sectionNumber) {
                case 1:
                    songUrl = SONG_FOR_SECTION1;
                    break;
                case 2:
                    songUrl = SONG_FOR_SECTION2;
                    break;
                case 3:
                    songUrl = SONG_FOR_SECTION3;
                    break;
                case 4:
                    songUrl = SONG_FOR_SECTION4;
                    break;
                default:
                    songUrl = "";
            }
            
            // Si no hay canción configurada, salir
            if (!songUrl || songUrl === "") {
                console.log("No hay canción configurada para la sección", sectionNumber);
                return;
            }
            
            // Crear nuevo elemento de audio
            try {
                currentAudio = new Audio(songUrl);
                currentAudio.loop = true; // Repetir canción en bucle
                currentAudio.volume = 0.5; // Volumen 50% (ajústalo entre 0 y 1)
                currentAudio.play().catch(e => {
                    console.log("Error al reproducir audio (necesita interacción del usuario):", e);
                    // Si hay error, esperamos al próximo clic del usuario
                });
                currentSectionMusic = sectionNumber;
                
                // Cambiar el texto del control de música
                const toggle = document.getElementById('musicToggle');
                if (toggle) toggle.innerHTML = `🎵 Canción Sección ${sectionNumber} ▶️`;
                
            } catch(e) {
                console.log("Error con el audio:", e);
            }
        }
        
        // Función para detener toda la música
        function stopAllMusic() {
            if (currentAudio) {
                currentAudio.pause();
                currentAudio = null;
            }
            currentSectionMusic = 0;
            const toggle = document.getElementById('musicToggle');
            if (toggle) toggle.innerHTML = `🎵 Música Personalizada ❤️`;
        }
        
        // Función para pausar/reanudar música (toggle)
        function toggleMusic() {
            if (currentAudio) {
                if (currentAudio.paused) {
                    currentAudio.play().catch(e => console.log(e));
                    const toggle = document.getElementById('musicToggle');
                    if (toggle) toggle.innerHTML = `🎵 Canción Sección ${currentSectionMusic} ▶️`;
                } else {
                    currentAudio.pause();
                    const toggle = document.getElementById('musicToggle');
                    if (toggle) toggle.innerHTML = `🎵 Música Pausada ⏸️`;
                }
            } else {
                // Si no hay música reproduciéndose, intentar reproducir la de la sección actual
                playMusicForSection(currentSectionMusic || 1);
            }
        }
        
        // ========== RESTO DEL CÓDIGO (ANIMACIONES, SPLASH, SECCIONES) ==========
        
        // Elementos principales
        const splash = document.getElementById('splashScreen');
        const loveCard = document.getElementById('loveCard');
        const anniversaryText = document.getElementById('anniversaryText');
        const animationContainer = document.getElementById('animationContainer');
        const musicToggleBtn = document.getElementById('musicToggle');
        
        if (musicToggleBtn) {
            musicToggleBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                toggleMusic();
            });
        }
        
        // Función para generar corazones masivos en cada clic
        function burstHeartsOnClick(event, intensity = 18) {
            if (!animationContainer) return;
            const heartEmojis = ['❤️', '💖', '💘', '💗', '💓', '💕', '💞', '💝', '🌸', '🌹', '✨'];
            const x = event.clientX;
            const y = event.clientY;
            for (let i = 0; i < intensity; i++) {
                const heart = document.createElement('div');
                heart.innerText = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
                heart.style.position = 'fixed';
                heart.style.left = `${x + (Math.random() * 80 - 40)}px`;
                heart.style.top = `${y + (Math.random() * 80 - 40)}px`;
                heart.style.fontSize = `${Math.floor(Math.random() * 32 + 18)}px`;
                heart.style.pointerEvents = 'none';
                heart.style.zIndex = '10000';
                heart.style.opacity = '1';
                heart.style.transition = 'transform 0.5s ease, opacity 0.7s';
                heart.style.transform = 'scale(0.5)';
                document.body.appendChild(heart);
                requestAnimationFrame(() => {
                    heart.style.transform = `scale(${Math.random() * 1.2 + 0.8}) translateY(-${Math.random() * 70 + 20}px)`;
                    heart.style.opacity = '0';
                });
                setTimeout(() => heart.remove(), 800);
            }
            for (let s = 0; s < intensity/2; s++) {
                const spark = document.createElement('div');
                spark.classList.add('sparkle');
                spark.style.left = `${x + (Math.random() * 60 - 30)}px`;
                spark.style.top = `${y + (Math.random() * 60 - 30)}px`;
                animationContainer.appendChild(spark);
                setTimeout(() => spark.remove(), 700);
            }
        }
        
        function generateFloatingHearts(count = 12, extraSparkle = true) {
            if (!animationContainer) return;
            const loveEmojis = ['❤️', '💖', '💘', '💗', '💓', '🌸', '🌹', '✨', '💋', '💕', '💞'];
            for (let i = 0; i < count; i++) {
                const randomEmoji = loveEmojis[Math.floor(Math.random() * loveEmojis.length)];
                const floatDiv = document.createElement('div');
                floatDiv.classList.add('floating-item');
                floatDiv.innerText = randomEmoji;
                const randX = Math.random() * (window.innerWidth - 60) + 30;
                const randY = window.innerHeight - 50 + (Math.random() * 70);
                floatDiv.style.left = `${randX}px`;
                floatDiv.style.top = `${randY}px`;
                floatDiv.style.fontSize = `${Math.floor(Math.random() * 28 + 18)}px`;
                animationContainer.appendChild(floatDiv);
                setTimeout(() => { if(floatDiv && floatDiv.remove) floatDiv.remove(); }, 1300);
            }
            if (extraSparkle) {
                for (let s = 0; s < count * 0.8; s++) {
                    const spark = document.createElement('div');
                    spark.classList.add('sparkle');
                    spark.style.left = `${Math.random() * window.innerWidth}px`;
                    spark.style.top = `${Math.random() * window.innerHeight}px`;
                    animationContainer.appendChild(spark);
                    setTimeout(() => spark.remove(), 800);
                }
            }
        }
        
        function explodeWithLove(intensity = 60) {
            if (!animationContainer) return;
            const loveEmojis = ['❤️', '💖', '💘', '💗', '💓', '🌸', '🌹', '✨', '💋', '🎉', '💕', '💞', '🌺', '⭐', '💝'];
            for (let i = 0; i < intensity; i++) {
                const randomEmoji = loveEmojis[Math.floor(Math.random() * loveEmojis.length)];
                const floatDiv = document.createElement('div');
                floatDiv.classList.add('floating-item');
                floatDiv.innerText = randomEmoji;
                const randX = Math.random() * window.innerWidth;
                const randY = window.innerHeight / 2 + (Math.random() * window.innerHeight / 2);
                floatDiv.style.left = `${randX}px`;
                floatDiv.style.top = `${randY}px`;
                floatDiv.style.fontSize = `${Math.floor(Math.random() * 34 + 18)}px`;
                animationContainer.appendChild(floatDiv);
                setTimeout(() => { if(floatDiv && floatDiv.remove) floatDiv.remove(); }, 1300);
            }
            for (let s = 0; s < intensity; s++) {
                setTimeout(() => {
                    const spark = document.createElement('div');
                    spark.classList.add('sparkle');
                    spark.style.left = `${Math.random() * window.innerWidth}px`;
                    spark.style.top = `${Math.random() * window.innerHeight}px`;
                    animationContainer.appendChild(spark);
                    setTimeout(() => spark.remove(), 800);
                }, s * 8);
            }
        }
        
        // Transición de splash a carta
        function transitionToCard() {
            explodeWithLove(75);
            splash.classList.add('hide');
            setTimeout(() => {
                loveCard.classList.add('visible');
                generateFloatingHearts(25, true);
                setupCardButtons();
            }, 300);
            setTimeout(() => {
                if (splash && splash.parentNode) splash.style.display = 'none';
            }, 1000);
        }
        
        let currentSection = 1;
        function goToSection(sectionNumber, clickEvent = null) {
            if (sectionNumber < 1) sectionNumber = 1;
            if (sectionNumber > 4) sectionNumber = 4;
            if (currentSection === sectionNumber) return;
            
            // 🎵 REPRODUCIR MÚSICA DE LA NUEVA SECCIÓN 🎵
            playMusicForSection(sectionNumber);
            
            const activeSection = document.querySelector('.section.active');
            if (activeSection) activeSection.classList.remove('active');
            const newSection = document.getElementById(`section${sectionNumber}`);
            if (newSection) {
                newSection.classList.add('active');
                currentSection = sectionNumber;
            }
            generateFloatingHearts(8, false);
            if (clickEvent) burstHeartsOnClick(clickEvent, 12);
        }
        
        function setupCardButtons() {
            const actions = {
                nextBtn1: (e) => { goToSection(2, e); },
                prevBtn2: (e) => { goToSection(1, e); },
                nextBtn2: (e) => { goToSection(3, e); },
                prevBtn3: (e) => { goToSection(2, e); },
                celebrateBtn: (e) => { massiveCelebration(e); },
                restartBtn: (e) => { goToSection(1, e); generateFloatingHearts(22, true); }
            };
            
            function massiveCelebration(event) {
                for (let wave = 0; wave < 3; wave++) {
                    setTimeout(() => { generateFloatingHearts(28, true); }, wave * 200);
                }
                if (event) burstHeartsOnClick(event, 30);
                const card = document.querySelector('.love-card');
                if (card) {
                    card.style.transform = 'scale(1.02)';
                    setTimeout(() => { if(card) card.style.transform = ''; }, 300);
                }
                setTimeout(() => {
                    goToSection(4, event);
                    generateFloatingHearts(26, true);
                }, 400);
            }
            
            for (let [id, action] of Object.entries(actions)) {
                const btn = document.getElementById(id);
                if (btn) {
                    const newBtn = btn.cloneNode(true);
                    btn.parentNode.replaceChild(newBtn, btn);
                    newBtn.addEventListener('click', (e) => {
                        e.stopPropagation();
                        action(e);
                    });
                }
            }
        }
        
        // Splash timer
        let splashTimer;
        function startSplashTimer() {
            let heartInterval = setInterval(() => {
                if (splash && splash.style.display !== 'none' && !splash.classList.contains('hide')) {
                    if (animationContainer) {
                        const miniHeart = document.createElement('div');
                        miniHeart.innerText = '💕';
                        miniHeart.style.position = 'fixed';
                        miniHeart.style.fontSize = '20px';
                        miniHeart.style.pointerEvents = 'none';
                        miniHeart.style.zIndex = '2001';
                        miniHeart.style.left = `${Math.random() * window.innerWidth}px`;
                        miniHeart.style.top = `${Math.random() * (window.innerHeight * 0.6) + 50}px`;
                        miniHeart.style.animation = 'floatLove 1s ease-out forwards';
                        animationContainer.appendChild(miniHeart);
                        setTimeout(() => { if(miniHeart && miniHeart.remove) miniHeart.remove(); }, 1000);
                    }
                } else {
                    clearInterval(heartInterval);
                }
            }, 600);
            
            splashTimer = setTimeout(() => {
                if (anniversaryText) {
                    anniversaryText.style.animation = 'none';
                    anniversaryText.style.transform = 'scale(1.2)';
                    setTimeout(() => { if(anniversaryText) anniversaryText.style.transform = ''; }, 150);
                }
                transitionToCard();
                clearInterval(heartInterval);
            }, 3000);
        }
        
        if (splash) {
            splash.addEventListener('click', (e) => {
                if (splash && !splash.classList.contains('hide') && splash.style.display !== 'none') {
                    if (splashTimer) clearTimeout(splashTimer);
                    burstHeartsOnClick(e, 30);
                    transitionToCard();
                }
            });
        }
        
        startSplashTimer();
        
        setTimeout(() => {
            if (loveCard && !loveCard.classList.contains('visible')) {
                if (splashTimer) clearTimeout(splashTimer);
                transitionToCard();
            }
        }, 6000);
        
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.attributeName === 'class' && loveCard.classList.contains('visible')) {
                    setupCardButtons();
                    observer.disconnect();
                }
            });
        });
        observer.observe(loveCard, { attributes: true });
        
        // Activar música de la sección 1 al iniciar la carta
        setTimeout(() => {
            if (loveCard.classList.contains('visible')) {
                playMusicForSection(1);
            }
        }, 1000);
        
    })();
