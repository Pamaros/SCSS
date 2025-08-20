


window.addEventListener('scroll', function() {
    
    if (window.pageYOffset >= 200) {
        document.querySelector('header').classList.add('header--fixed');
    } else {
        document.querySelector('header').classList.remove('header--fixed');
    }
});
 