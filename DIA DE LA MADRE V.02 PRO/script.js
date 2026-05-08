        const card = document.getElementById('card');
        const cardWrapper = document.getElementById('cardWrapper');
        const closeHint = document.getElementById('closeHint');
        let isOpen = false;

      
        cardWrapper.addEventListener('click', function(e) {
            e.stopPropagation();

            if (!isOpen) {
                openCard();
            } else {
                if (e.target.closest('.card-inner') || e.target.closest('#closeHint')) {
                    closeCard();
                }
            }
        });

        closeHint.addEventListener('click', function(e) {
            e.stopPropagation();
            closeCard();
        });

        function openCard() {
            isOpen = true;
            card.classList.add('open');

            setTimeout(() => {
                launchConfetti();
            }, 500);
        }

        function closeCard() {
            isOpen = false;
            card.classList.remove('open');
        }

        function launchConfetti() {
            if (typeof confetti !== 'undefined') {
                const duration = 3000;
                const end = Date.now() + duration;
                const colors = ['#e91e63', '#f06292', '#f48fb1', '#ff4081', '#c2185b', '#ffd700', '#fff', '#ff80ab'];

                (function frame() {
                    confetti({
                        particleCount: 4,
                        angle: 60,
                        spread: 55,
                        origin: { x: 0, y: 0.6 },
                        colors: colors
                    });
                    confetti({
                        particleCount: 4,
                        angle: 120,
                        spread: 55,
                        origin: { x: 1, y: 0.6 },
                        colors: colors
                    });

                    if (Date.now() < end) {
                        requestAnimationFrame(frame);
                    }
                })();

                setTimeout(() => {
                    confetti({
                        particleCount: 80,
                        spread: 100,
                        origin: { y: 0.4 },
                        colors: colors
                    });
                }, 100);
            } else {
              
                createDOMConfetti();
            }
        }


        function createDOMConfetti() {
            const colors = ['#e91e63', '#f06292', '#f48fb1', '#ff4081', '#c2185b', '#ffd700', '#fff', '#ff80ab', '#ffeb3b', '#ff4081'];

            for (let i = 0; i < 80; i++) {
                const piece = document.createElement('div');
                const color = colors[Math.floor(Math.random() * colors.length)];
                const size = Math.random() * 8 + 5;
                const left = Math.random() * 100;
                const duration = Math.random() * 2.5 + 2;
                const delay = Math.random() * 1.5;
                const shape = Math.random() > 0.5 ? '50%' : '2px';

                piece.style.cssText = `
                    position: fixed;
                    top: -15px;
                    left: ${left}%;
                    width: ${size}px;
                    height: ${size}px;
                    background: ${color};
                    border-radius: ${shape};
                    pointer-events: none;
                    z-index: 1000;
                    animation: confetti-fall ${duration}s ease-in forwards;
                    animation-delay: ${delay}s;
                    box-shadow: 0 0 4px ${color}66;
                `;

                document.body.appendChild(piece);

                setTimeout(() => {
                    piece.remove();
                }, (duration + delay) * 1000 + 100);
            }
        }

        if (!document.getElementById('confettiFallbackStyle')) {
            const style = document.createElement('style');
            style.id = 'confettiFallbackStyle';
            style.textContent = `
                @keyframes confetti-fall {
                    0% { transform: translateY(-15px) rotate(0deg) scale(1); opacity: 1; }
                    100% { transform: translateY(110vh) rotate(720deg) scale(0.3); opacity: 0; }
                }
            `;
            document.head.appendChild(style);
        }

        function createStars() {
            const container = document.getElementById('starsBg');

            for (let i = 0; i < 80; i++) {
                const star = document.createElement('div');
                star.className = 'star';

                const size = Math.random() * 3 + 1;
                const left = Math.random() * 100;
                const top = Math.random() * 100;
                const duration = Math.random() * 3 + 2;
                const delay = Math.random() * 5;
                const maxOpacity = Math.random() * 0.5 + 0.3;

                star.style.cssText = `
                    left: ${left}%;
                    top: ${top}%;
                    width: ${size}px;
                    height: ${size}px;
                    --duration: ${duration}s;
                    --delay: ${delay}s;
                    --max-opacity: ${maxOpacity};
                `;

                container.appendChild(star);
            }
        }

        createStars();

        function createPetals() {
            const container = document.getElementById('petalsContainer');
            const petalColors = [
                '#f48fb1', '#f06292', '#f8bbd0', '#fce4ec',
                '#e91e63', '#ff80ab', '#ff4081', '#c2185b'
            ];

            for (let i = 0; i < 25; i++) {
                const petal = document.createElement('div');
                petal.className = 'petal';

                const size = Math.random() * 12 + 8;
                const left = Math.random() * 110 - 5;
                const duration = Math.random() * 8 + 8;
                const delay = Math.random() * 12;
                const color = petalColors[Math.floor(Math.random() * petalColors.length)];

                petal.style.cssText = `
                    left: ${left}%;
                    --size: ${size}px;
                    --duration: ${duration}s;
                    --delay: ${delay}s;
                    --petal-color: ${color};
                `;

                container.appendChild(petal);
            }
        }

        createPetals();

        function createSparkles() {
            const container = document.getElementById('sparkleContainer');

            for (let i = 0; i < 30; i++) {
                const sparkle = document.createElement('div');
                sparkle.className = 'sparkle';

                const left = Math.random() * 100;
                const top = Math.random() * 100;
                const duration = Math.random() * 3 + 2;
                const delay = Math.random() * 5;

                sparkle.style.cssText = `
                    left: ${left}%;
                    top: ${top}%;
                    --duration: ${duration}s;
                    --delay: ${delay}s;
                `;

                container.appendChild(sparkle);
            }
        }

        createSparkles();


        function loadConfettiLibrary() {
            if (typeof confetti !== 'undefined') return;

            const script = document.createElement('script');
            script.src = 'https://cdn.jsdelivr.net/npm/canvas-confetti@1';
            script.onload = () => {
                console.log('🌸 Confetti library loaded!');
            };
            document.head.appendChild(script);
        }

        loadConfettiLibrary();


        let touchTimeout;
        document.addEventListener('touchstart', function() {
            clearTimeout(touchTimeout);
        }, { passive: true });

        console.log('🌸✨ ¡Feliz Día de las Madres! 💗✨');
        console.log('🌸 Hecho con amor para la mejor mamá del mundo');