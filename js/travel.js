// Travel Checklist

let checkboxes =
    document.querySelectorAll(
        ".travel-checklist input"
    );


let progressText =
    document.getElementById("progressText");


let progressFill =
    document.getElementById("progressFill");


let completeAllBtn =
    document.getElementById("completeAllBtn");


// Update progress

function updateProgress() {

    let completed = 0;

    checkboxes.forEach(function (checkbox) {

        if (checkbox.checked) {

            completed++;

            checkbox.parentElement.classList.add(
                "completed"
            );

        } else {

            checkbox.parentElement.classList.remove(
                "completed"
            );

        }

    });


    let total = checkboxes.length;


    let percentage =
        (completed / total) * 100;


    progressText.innerHTML =
        completed + " of " + total + " completed";


    progressFill.style.width =
        percentage + "%";

}


// Run when checkbox changes

checkboxes.forEach(function (checkbox) {

    checkbox.addEventListener(
        "change",
        updateProgress
    );

});


// Mark All Complete

completeAllBtn.addEventListener(
    "click",
    function () {

        checkboxes.forEach(function (checkbox) {

            checkbox.checked = true;

        });


        updateProgress();

    }
);


// Random Travel Tip
let tipButton =
    document.getElementById("tipButton");


let randomTip =
    document.getElementById("randomTip");


let travelTips = [

    "Carry a reusable water bottle during long journeys.",

    "Keep digital copies of important documents on your phone.",

    "Start early when visiting popular tourist destinations.",

    "Keep some cash with you for small local purchases.",

    "Respect local customs and keep tourist places clean.",

    "Check transportation schedules before leaving.",

    "Keep your phone and power bank charged during travel."

];


tipButton.addEventListener(
    "click",
    function () {

        let randomIndex =
            Math.floor(
                Math.random() * travelTips.length
            );


        randomTip.innerHTML =
            travelTips[randomIndex];

    }
);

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