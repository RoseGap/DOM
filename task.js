function revealOnScroll() {
    const reveals = document.querySelectorAll('.reveal');


    reveals.forEach((element) => {

        if (element.classList.contains('reveal_active')) {
            return;
        }

        const rect = element.getBoundingClientRect();

        const windowHeight = window.innerHeight || document.documentElement.clientHeight;

        if (rect.top < windowHeight && rect.bottom > 0) {
            element.classList.add('reveal_active');
        }
    });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);