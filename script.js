const toggleButton = document.getElementsByClassName('toggle-button')[0];
const navbarLinks = document.getElementsByClassName('navbar-links')[0];

toggleButton.addEventListener('click', (event) => {
    navbarLinks.classList.toggle('active');
});
// Source - https://stackoverflow.com/q/62875228
// Posted by lagixoni, modified by community. See post 'Timeline' for change history
// Retrieved 2026-12-03, License - CC BY-SA 4.0

    $(document).bind('mousemove', function(e){
        $('#tail').css({
            left: e.clientX + 20,
            top: e.clientY + document.body.scrollTop
        });
    });