// CREATIV AFRICA - FIRST INTERACTION

const exploreButton = document.querySelector("button");

exploreButton.addEventListener("click", function() {
    document.querySelector(".marketplace").scrollIntoView({
        behavior: "smooth"
    });
});