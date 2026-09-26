// Food Category Filter


let filterButtons =
    document.querySelectorAll(".food-filter-btn");

let foodCards =
    document.querySelectorAll(".food-card");


filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        // Remove active class from all buttons

        filterButtons.forEach(function (btn) {

            btn.classList.remove("active");

        });


        // Add active class to clicked button

        button.classList.add("active");


        let selectedCategory =
            button.getAttribute("data-category");


        // Show or hide food cards

        foodCards.forEach(function (card) {

            let cardCategory =
                card.getAttribute("data-category");


            if (
                selectedCategory === "all" ||
                selectedCategory === cardCategory
            ) {

                card.style.display = "block";

            } else {

                card.style.display = "none";

            }

        });

    });

});


// Food Details Modal


let foodButtons =
    document.querySelectorAll(".food-details");

let foodModal =
    document.getElementById("foodModal");

let modalTitle =
    document.getElementById("modalTitle");

let modalText =
    document.getElementById("modalText");

let modalClose =
    document.getElementById("modalClose");


let foodInformation = {

    bhapa: {
        title: "Bhapa Pitha",
        text: "Bhapa Pitha is a traditional Bangladeshi steamed rice cake made with rice flour, coconut and jaggery. It is especially popular during winter."
    },

    chingri: {
        title: "Chingri Malai Curry",
        text: "Chingri Malai Curry is a popular Bengali shrimp dish cooked with coconut milk and aromatic spices."
    },

    kala: {
        title: "Beef Kala Bhuna",
        text: "Beef Kala Bhuna is a traditional spicy beef dish prepared by slow cooking meat with onions and aromatic spices."
    },

    panta: {
        title: "Panta Ilish",
        text: "Panta Ilish is a traditional Bengali combination of fermented rice and fried hilsa fish, especially associated with Pohela Boishakh celebrations."
    },

    fuchka: {
        title: "Fuchka",
        text: "Fuchka is one of the most popular street foods in Bangladesh. It is usually filled with spicy mashed potato and served with tangy tamarind water."
    },

    pitha: {
        title: "Traditional Pitha",
        text: "Bangladesh has many varieties of pitha prepared from rice flour, coconut, jaggery and other local ingredients."
    }

};


foodButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        let foodName =
            button.getAttribute("data-food");


        modalTitle.innerHTML =
            foodInformation[foodName].title;


        modalText.innerHTML =
            foodInformation[foodName].text;


        foodModal.style.display = "flex";

    });

});


// Close modal

modalClose.addEventListener("click", function () {

    foodModal.style.display = "none";

});


// Close modal by clicking outside

foodModal.addEventListener("click", function (event) {

    if (event.target === foodModal) {

        foodModal.style.display = "none";

    }

});


// Culture Card Interaction

let cultureCards =
    document.querySelectorAll(".culture-card");


cultureCards.forEach(function (card) {

    card.addEventListener("click", function () {

        let cultureType =
            card.getAttribute("data-culture");


        if (cultureType === "dress") {

            alert(
                "Traditional Bangladeshi dress includes Saree, Panjabi and other regional clothing."
            );

        }

        else if (cultureType === "festival") {

            alert(
                "Bangladesh celebrates many cultural and religious festivals throughout the year."
            );

        }

        else if (cultureType === "music") {

            alert(
                "Baul music and Bengali folk songs are important parts of Bangladeshi cultural heritage."
            );

        }

        else if (cultureType === "craft") {

            alert(
                "Nakshi Kantha, Jamdani and other handmade crafts represent Bangladesh's rich artistic tradition."
            );

        }

    });

});

// Footer Current Year

let copyright =
    document.querySelector(".copyright p");


if (copyright) {

    let currentYear =
        new Date().getFullYear();

    copyright.innerHTML =
        "© " + currentYear +
        " Hidden Bangladesh. All rights reserved.";

}