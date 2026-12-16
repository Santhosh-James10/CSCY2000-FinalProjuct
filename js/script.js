/*
Author: Santhosh James
File Name: script.js
Date: [Add Date]
*/


/* =====================================
   HAMBURGER MENU FUNCTION
===================================== */

function toggleMenu() {

    // Find the navigation
    var navigation = document.getElementById("navigation");


    // Check if the menu is open
    if (navigation.style.display === "block") {

        // Close the menu
        // (an empty value lets the CSS file decide again,
        // so the menu still shows on desktop screens)
        navigation.style.display = "";

    } else {

        // Open the menu
        navigation.style.display = "block";

    }

}


/* =====================================
   SHOW / HIDE CONTENT FUNCTION
===================================== */

function showInformation() {

    // Find the extra information
    var information = document.getElementById("extra-information");


    // Check if the information is shown
    if (information.style.display === "block") {

        // Hide information
        information.style.display = "none";

    } else {

        // Show information
        information.style.display = "block";

    }

}
