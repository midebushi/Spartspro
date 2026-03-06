document.addEventListener('DOMContentLoaded', () => {
    const burgerBtnElement = document.querySelector('#burger-btn')
    const navElement = document.querySelector('#header-nav')
    const body = document.body

    if (!burgerBtnElement || !navElement) return

    burgerBtnElement.addEventListener('click', () => {
        burgerBtnElement.classList.toggle('is-active');
        navElement.classList.toggle('is-active');
        
        body.classList.toggle('lock');

        const isMenuOpen = burgerBtnElement.classList.contains('is-active');
        burgerBtnElement.setAttribute('aria-expanded', isMenuOpen);
    })
})