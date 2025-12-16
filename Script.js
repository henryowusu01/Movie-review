document.addEventListener("DOMContentLoaded", function () {

    const images = document.querySelectorAll("a img");

    images.forEach(img => {
        img.addEventListener("mouseenter", () => {
            images.forEach(otherImg => {
                if (otherImg !== img) {
                    otherImg.classList.add("fade-image"); // Make others transparent
                }
            });

            img.classList.add("pop-image"); // Slight pop for hovered image
        });

        img.addEventListener("mouseleave", () => {
            images.forEach(otherImg => {
                otherImg.classList.remove("fade-image");
            });

            img.classList.remove("pop-image");
        });
    });

});