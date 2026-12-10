const loadBtn = document.getElementById("loadBtn");
const spinner = document.getElementById("loadingSpinner");
const home = document.getElementById("home");

if (loadBtn && spinner && home) {

    loadBtn.addEventListener("click", function () {

        home.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

        spinner.classList.remove("show");
        spinner.style.opacity = "1";

        void spinner.offsetWidth;

        setTimeout(function () {
            spinner.classList.add("show");
        }, 400);

        setTimeout(function () {
            spinner.classList.remove("show");
            spinner.style.opacity = "1";
        }, 2500);

    });

}
const revealElements = document.querySelectorAll(
    "#home .container > *, " +
    "#flexbox > *, " +
    "#flexbox .card, " +
    "#grid .container > *, " +
    "#grid .grid-item, " +
    "#animation > *, " +
    "#animation .animation-box"
);

const observer = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {
    entry.target.classList.add("visible");
} else {
    entry.target.classList.remove("visible");
}
    });

}, {
    threshold: 0.1,
    rootMargin: "0px 0px -40px 0px"
});

revealElements.forEach(function (element) {

    element.classList.add("reveal");
    observer.observe(element);

});
