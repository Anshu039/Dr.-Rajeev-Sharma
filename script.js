const mobileMenu = document.getElementById("mobileMenu");
const hamburger = document.getElementById("hamburger");
const closeMenu = document.getElementById("closeMenu");

/* OPEN MENU */
hamburger.addEventListener("click", () => {
    mobileMenu.classList.add("active");
});

/* CLOSE MENU */
closeMenu.addEventListener("click", () => {
    mobileMenu.classList.remove("active");
});

/* AUTO CLOSE MENU WHEN CLICK LINK */
const mobileLinks = document.querySelectorAll(".mobile-links a");

mobileLinks.forEach(link => {
    link.addEventListener("click", () => {
        if(window.innerWidth <= 991){
            mobileMenu.classList.remove("active");
        }
    });
});






const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {
    const button = item.querySelector(".faq-question");

    button.addEventListener("click", () => {

        faqItems.forEach(faq => {
            if(faq !== item){
                faq.classList.remove("active");
            }
        });

        item.classList.toggle("active");
    });
});