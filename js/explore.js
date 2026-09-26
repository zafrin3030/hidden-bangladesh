// SEARCH


let searchInput =
    document.getElementById("searchInput");


let searchButton =
    document.getElementById("searchButton");

// CATEGORY BUTTONS

let categoryButtons =
    document.querySelectorAll(".category-btn");

// HEADING

let placesHeading =
    document.getElementById("placesHeading");

// PLACE COUNT

let placeCount =
    document.getElementById("placeCount");


// NO RESULT

let noResult =
    document.getElementById("noResult");

// SEE MORE BUTTON

let seeMorePlaces =
    document.getElementById("seeMorePlaces");


let seeMoreText =
    document.getElementById("seeMoreText");


let seeMoreIcon =
    document.getElementById("seeMoreIcon");

// CURRENT FILTER

let selectedCategory = "all";

// SEE MORE STATE

let showAllPlaces = false;

// INITIAL PLACE LIMIT

let initialPlaceLimit = 3;

// GET DIVISION FROM URL

let urlParams =
    new URLSearchParams(
        window.location.search
    );


let selectedDivision =
    urlParams.get("division");

// DIVISION NAMES

let divisionNames = {

    dhaka: "Dhaka",

    chattogram: "Chattogram",

    rajshahi: "Rajshahi",

    khulna: "Khulna",

    barishal: "Barishal",

    sylhet: "Sylhet",

    rangpur: "Rangpur",

    mymensingh: "Mymensingh"

};


// UPDATE HEADING

function updateHeading() {

    if (
        selectedDivision &&
        divisionNames[selectedDivision]
    ) {

        placesHeading.innerText =
            divisionNames[selectedDivision] +
            " Destinations";

    }

    else {

        placesHeading.innerText =
            "Hidden Gems of Bangladesh";

    }

}

// INITIAL HEADING

updateHeading();


// GET ALL PLACE CARDS

function getPlaceCards() {

    return document.querySelectorAll(
        ".place-card"
    );

}

// FILTER PLACES

function filterPlaces() {

    let searchText =
        searchInput.value
            .toLowerCase()
            .trim();


    let cards =
        getPlaceCards();


    let matchingCards = [];

    // FIND MATCHING PLACES

    cards.forEach(function (card) {

        // Place Name
        let name =
            card
                .querySelector("h3")
                .innerText
                .toLowerCase();


        // Location
        let location =
            card
                .querySelector(".place-location")
                .innerText
                .toLowerCase();


        // Category
        let category =
            card.dataset.category
                .toLowerCase();


        // Division
        let division =
            card.dataset.division
                .toLowerCase();

        // SEARCH

        let searchMatch =
            name.includes(searchText) ||
            location.includes(searchText) ||
            division.includes(searchText);

        // CATEGORY

        let categoryMatch =
            selectedCategory === "all" ||
            category === selectedCategory;

        // DIVISION

        let divisionMatch =
            !selectedDivision ||
            division === selectedDivision;

        // FINAL MATCH

        if (
            searchMatch &&
            categoryMatch &&
            divisionMatch
        ) {

            matchingCards.push(card);

        }

    });


    // TOTAL MATCHING PLACES

    let totalMatching =
        matchingCards.length;

    // SEE MORE BUTTON


    if (
        totalMatching > initialPlaceLimit
    ) {

        seeMorePlaces.style.display =
            "inline-flex";

    }

    else {

        seeMorePlaces.style.display =
            "none";

    }

    // SHOW MATCHING CARDS


    matchingCards.forEach(
        function (card, index) {

            if (
                showAllPlaces ||
                index < initialPlaceLimit
            ) {

                card.style.display =
                    "block";

            }

            else {

                card.style.display =
                    "none";

            }

        }
    );

    // HIDE NON-MATCHING CARDS

    cards.forEach(function (card) {

        if (
            !matchingCards.includes(card)
        ) {

            card.style.display =
                "none";

        }

    });


    // PLACE COUNT

    let visibleCount = 0;


    matchingCards.forEach(
        function (card, index) {

            if (
                showAllPlaces ||
                index < initialPlaceLimit
            ) {

                visibleCount++;

            }

        }
    );


    placeCount.innerHTML =
        '<i class="fa-solid fa-location-dot"></i> ' +
        visibleCount +
        " destinations to explore";


    // NO RESULT

    if (totalMatching === 0) {

        noResult.style.display =
            "block";

    }

    else {

        noResult.style.display =
            "none";

    }

    // BUTTON TEXT

    if (showAllPlaces) {

        seeMoreText.innerText =
            "See Less Places";


        seeMoreIcon.className =
            "fa-solid fa-chevron-up";

    }

    else {

        seeMoreText.innerText =
            "See More Places";


        seeMoreIcon.className =
            "fa-solid fa-chevron-down";

    }

}

// SEARCH BUTTON

searchButton.addEventListener(
    "click",
    function () {

        showAllPlaces = false;

        filterPlaces();

    }
);


// LIVE SEARCH

searchInput.addEventListener(
    "input",
    function () {

        showAllPlaces = false;

        filterPlaces();

    }
);


// CATEGORY BUTTONS

categoryButtons.forEach(
    function (button) {

        button.addEventListener(
            "click",
            function () {

                // Remove active
                categoryButtons.forEach(
                    function (btn) {

                        btn.classList.remove(
                            "active"
                        );

                    }
                );


                // Add active
                button.classList.add(
                    "active"
                );


                // Get category
                selectedCategory =
                    button.dataset.category;


                // Start again from first 3
                showAllPlaces = false;

                // ALL PLACES

                if (
                    selectedCategory === "all"
                ) {

                    selectedDivision = null;


                    // Remove ?division=... from URL
                    window.history.replaceState(
                        {},
                        document.title,
                        "explore.html"
                    );


                    // Reset heading
                    updateHeading();

                }


                // Apply filter
                filterPlaces();

            }
        );

    }
);


// SEE MORE / SEE LESS

seeMorePlaces.addEventListener(
    "click",
    function () {

        if (showAllPlaces) {

            showAllPlaces = false;

        }

        else {


            showAllPlaces = true;

        }


        filterPlaces();

    }
);


// ========================================
// DETAILS MODAL
// ========================================

let detailsModal =
    document.getElementById(
        "detailsModal"
    );


let closeDetails =
    document.getElementById(
        "closeDetails"
    );


let modalCloseButton =
    document.getElementById(
        "modalCloseButton"
    );


let modalName =
    document.getElementById(
        "modalName"
    );


let modalLocation =
    document.getElementById(
        "modalLocation"
    );


let modalType =
    document.getElementById(
        "modalType"
    );


let modalTime =
    document.getElementById(
        "modalTime"
    );


let modalDescription =
    document.getElementById(
        "modalDescription"
    );

// DETAILS BUTTONS

let detailsButtons =
    document.querySelectorAll(
        ".details-btn"
    );


detailsButtons.forEach(
    function (button) {

        button.addEventListener(
            "click",
            function () {

                // Get information
                let name =
                    button.dataset.name;


                let location =
                    button.dataset.location;


                let type =
                    button.dataset.type;


                let time =
                    button.dataset.time;


                let description =
                    button.dataset.description;


                // Put information into modal
                modalName.innerText =
                    name;


                modalLocation.innerText =
                    location;


                modalType.innerText =
                    type;


                modalTime.innerText =
                    time;


                modalDescription.innerText =
                    description;


                // Show modal
                detailsModal.style.display =
                    "flex";

            }
        );

    }
);


// CLOSE DETAILS

closeDetails.addEventListener(
    "click",
    function () {

        detailsModal.style.display =
            "none";

    }
);


// CLOSE MODAL BUTTON

modalCloseButton.addEventListener(
    "click",
    function () {

        detailsModal.style.display =
            "none";

    }
);

// CLICK OUTSIDE MODAL

detailsModal.addEventListener(
    "click",
    function (event) {

        if (
            event.target === detailsModal
        ) {

            detailsModal.style.display =
                "none";

        }

    }
);


// COPYRIGHT

let copyright =
    document.querySelector(
        ".copyright p"
    );


if (copyright) {

    let currentYear =
        new Date().getFullYear();


    copyright.innerHTML =
        "© " +
        currentYear +
        " Hidden Bangladesh. All rights reserved.";

}

filterPlaces();