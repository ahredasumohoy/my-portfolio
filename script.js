function showJourney() {
    const journey = document.getElementById("journey-message");

    if (journey) {
        journey.style.display =
            journey.style.display === "none" ? "block" : "none";
    }
}