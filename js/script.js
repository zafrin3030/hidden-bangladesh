// Add simple effect to destination cards

let destinationCards = document.querySelectorAll(".destination-card");

destinationCards.forEach(function (card) {

    card.addEventListener("mouseenter", function () {

        card.style.transform = "translateY(-5px)";
        card.style.transition = "0.3s";

    });


    card.addEventListener("mouseleave", function () {

        card.style.transform = "translateY(0)";

    });

});


// Add simple effect to feature cards

let featureCards = document.querySelectorAll(".feature-card");

featureCards.forEach(function (card) {

    card.addEventListener("mouseenter", function () {

        card.style.transform = "translateY(-5px)";
        card.style.transition = "0.3s";

    });


    card.addEventListener("mouseleave", function () {

        card.style.transform = "translateY(0)";

    });

});


// Display current year in copyright

let year = new Date().getFullYear();

let copyrightText = document.querySelector(".copyright p");

if (copyrightText) {

    copyrightText.innerHTML =
        "© " + year + " Hidden Bangladesh. All rights reserved.";

}