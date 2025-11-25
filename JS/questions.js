const titles = document.querySelectorAll('.questions__title');

titles.forEach(title => {
    title.addEventListener('click', () => {
        const answer = title.parentElement;
        const padding = answer.parentElement;
        const arrow = title.querySelector('.questions__arrow');
        const text = answer.querySelector('.questions__show');

        if (text.style.height) {
            text.style.height = null;
            padding.classList.remove('questions__padding--add');
            arrow.classList.remove('questions__arrow--rotate');
        } else {
            // Cerrar las otras preguntas
            document.querySelectorAll('.questions__show').forEach(el => el.style.height = null);
            document.querySelectorAll('.questions__padding').forEach(el => el.classList.remove('questions__padding--add'));
            document.querySelectorAll('.questions__arrow').forEach(el => el.classList.remove('questions__arrow--rotate'));

            // Abrir la seleccionada
            text.style.height = text.scrollHeight + 'px';
            padding.classList.add('questions__padding--add');
            arrow.classList.add('questions__arrow--rotate');
        }
    });
});
