document.addEventListener('DOMContentLoaded', () => {
    const contentRows = document.querySelectorAll('.content-row');

    const observerOptions = {
        root: null,
        threshold: 0.1,
        rootMargin: '0px'
    };

    const observerCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.remove('hidden');
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    contentRows.forEach(row => {
        row.classList.add('hidden');
        observer.observe(row);
    });
});