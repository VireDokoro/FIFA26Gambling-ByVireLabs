// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', () => {
    
    const startButton = document.getElementById('btn-start');

    // Efecto de interacción sutil en el botón principal para validar el setup de JS
    if (startButton) {
        startButton.addEventListener('click', () => {
            // Solo una retroalimentación visual elegante al hacer click en esta fase
            startButton.style.transform = 'scale(0.95)';
            setTimeout(() => {
                startButton.style.transform = 'none';
                console.log('VireLabs × FIFA26 Predictor: Landing cargada. Fase 1 activa.');
            }, 150);
        });
    }

    // Efecto parallax muy suave e imperceptible al mover el ratón en pantallas grandes
    if (window.innerWidth > 1024) {
        const watermark = document.querySelector('.watermark-bg');
        document.addEventListener('mousemove', (e) => {
            const moveX = (e.clientX - window.innerWidth / 2) * 0.01;
            const moveY = (e.clientY - window.innerHeight / 2) * 0.01;
            if (watermark) {
                watermark.style.transform = `translate(calc(-50% + ${moveX}px), calc(-50% + ${moveY}px)) rotate(-15deg)`;
            }
        });
    }
});