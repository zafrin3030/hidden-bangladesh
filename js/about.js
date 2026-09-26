// Gallery

let galleryItems =
    document.querySelectorAll(".gallery-item");

// Gallery More Button


let galleryMoreButton =
    document.getElementById(
        "galleryMoreButton"
    );


let galleryMoreText =
    document.getElementById(
        "galleryMoreText"
    );


let galleryMoreIcon =
    document.getElementById(
        "galleryMoreIcon"
    );

// Gallery Settings


let galleryLimit = 3;

let showAllGallery = false;

// Show / Hide Gallery Images

function updateGallery() {

    let totalImages =
        galleryItems.length;

    // Show or Hide Images

    galleryItems.forEach(
        function (item, index) {

            if (
                showAllGallery ||
                index < galleryLimit
            ) {

                item.style.display =
                    "block";

            }

            else {

                item.style.display =
                    "none";

            }

        }
    );

    // More Button

    if (
        totalImages > galleryLimit
    ) {

        galleryMoreButton.style.display =
            "inline-flex";

    }

    else {

        galleryMoreButton.style.display =
            "none";

    }

    // Button Text

    if (showAllGallery) {

        galleryMoreText.innerText =
            "See Less Images";


        galleryMoreIcon.className =
            "fa-solid fa-chevron-up";

    }

    else {

        galleryMoreText.innerText =
            "See More Images";


        galleryMoreIcon.className =
            "fa-solid fa-chevron-down";

    }

}


// See More / See Less

galleryMoreButton.addEventListener(
    "click",
    function () {

        if (showAllGallery) {

            // SEE LESS

            showAllGallery = false;

        }

        else {

            // SEE MORE

            showAllGallery = true;

        }


        updateGallery();

    }
);

// Gallery Modal

let galleryModal =
    document.getElementById(
        "galleryModal"
    );


let modalImage =
    document.getElementById(
        "modalImage"
    );


let modalGalleryTitle =
    document.getElementById(
        "modalGalleryTitle"
    );


let modalGalleryLocation =
    document.getElementById(
        "modalGalleryLocation"
    );


let galleryClose =
    document.getElementById(
        "galleryClose"
    );

// Open Gallery Modal

galleryItems.forEach(
    function (item) {

        item.addEventListener(
            "click",
            function () {

                let image =
                    item.querySelector("img");


                let title =
                    item.querySelector("h3");


                let location =
                    item.querySelector("span");


                modalImage.src =
                    image.src;


                modalGalleryTitle.innerHTML =
                    title.innerHTML;


                modalGalleryLocation.innerHTML =
                    location.innerHTML;


                galleryModal.style.display =
                    "flex";

            }
        );

    }
);


// Close Modal

galleryClose.addEventListener(
    "click",
    function () {

        galleryModal.style.display =
            "none";

    }
);

// Close Modal by Clicking Outside

galleryModal.addEventListener(
    "click",
    function (event) {

        if (
            event.target === galleryModal
        ) {

            galleryModal.style.display =
                "none";

        }

    }
);

// Footer Current Year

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

updateGallery();