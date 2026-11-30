
function showPage(pageId) {

    const pages = document.querySelectorAll(".page");

    pages.forEach(function(page) {
        page.classList.add("hidden");
    });

    const selectedPage = document.getElementById(pageId);

    selectedPage.classList.remove("hidden");

    const navItems = document.querySelectorAll(".nav-item");

    navItems.forEach(function(item) {

        item.classList.remove("active");
        item.removeAttribute("aria-current");

        if (item.textContent.trim().toLowerCase() === pageId) {
            item.classList.add("active");
            item.setAttribute("aria-current", "page");
        }

    });

    const heading = selectedPage.querySelector("h1");
    if (heading) { heading.setAttribute("tabindex", "-1"); heading.focus({preventScroll: true}); }
    window.scrollTo(0, 0);

}
