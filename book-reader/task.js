document.addEventListener('DOMContentLoaded', () => {
    const book = document.getElementById('book');

    const fontSizeLinks = document.querySelectorAll('.font-size');

    fontSizeLinks.forEach((link) => {
        link.addEventListener('click', (event) => {
            event.preventDefault();

            fontSizeLinks.forEach((el) => el.classList.remove('font-size_active'));

            link.classList.add('font-size_active');

            book.classList.remove('book_fs-small', 'book_fs-big');

            const size = link.dataset.size;
            if (size === 'small') {
                book.classList.add('book_fs-small');
            } else if (size === 'big') {
                book.classList.add('book_fs-big');
            }
        });
    });

    const textColorLinks = document.querySelectorAll('[data-text-color]');

    textColorLinks.forEach((link) => {
        link.addEventListener('click', (event) => {
            event.preventDefault();

            textColorLinks.forEach((el) => el.classList.remove('color_active'));
            link.classList.add('color_active');

            book.classList.remove(
                'book_color-gray',
                'book_color-whitesmoke',
                'book_color-black'
            );

            const color = link.dataset.textColor;
            book.classList.add(`book_color-${color}`);
        });
    });

    const bgColorLinks = document.querySelectorAll('[data-bg-color]');

    bgColorLinks.forEach((link) => {
        link.addEventListener('click', (event) => {
            event.preventDefault();

            bgColorLinks.forEach((el) => el.classList.remove('color_active'));
            link.classList.add('color_active');

            book.classList.remove(
                'book_bg-gray',
                'book_bg-black',
                'book_bg-white'
            );

            const color = link.dataset.bgColor;
            book.classList.add(`book_bg-${color}`);
        });
    });
});