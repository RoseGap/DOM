function initRotators() {
    const rotators = document.querySelectorAll('.rotator');

    rotators.forEach((rotator) => {

        const cases = Array.from(rotator.querySelectorAll('.rotator__case'));

        if (cases.length === 0) return;

        let currentIndex = cases.findIndex((el) =>
            el.classList.contains('rotator__case_active')
        );

        if (currentIndex === -1) {
            currentIndex = 0;
            cases[0].classList.add('rotator__case_active');
        }

        applyColor(cases[currentIndex]);

        scheduleNext();

        function applyColor(element) {
            const color = element.dataset.color;
            if (color) {
                element.style.color = color;
            }
        }

        function scheduleNext() {

            const currentCase = cases[currentIndex];
            const speed = Number(currentCase.dataset.speed) || 1000;

            setTimeout(() => {
                cases[currentIndex].classList.remove('rotator__case_active');

                currentIndex = (currentIndex + 1) % cases.length;

                const nextCase = cases[currentIndex];
                nextCase.classList.add('rotator__case_active');
                applyColor(nextCase);

                scheduleNext();
            }, speed);
        }
    });
}

document.addEventListener('DOMContentLoaded', initRotators);