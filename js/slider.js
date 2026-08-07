const slider = document.querySelector(".collection-strip");
const track = document.querySelector(".collection-track");

if (slider && track) {

    let isDown = false;
    let startX;
    let currentX = 0;
    let previousX = 0;

    slider.addEventListener("mousedown", (e) => {

        isDown = true;
        slider.style.cursor = "grabbing";

        startX = e.pageX - previousX;

    });

    window.addEventListener("mouseup", () => {

        isDown = false;
        slider.style.cursor = "grab";

        previousX = currentX;

    });

    window.addEventListener("mousemove", (e) => {

        if (!isDown) return;

        e.preventDefault();

        currentX = e.pageX - startX;

        track.style.transform = `translateX(${currentX}px)`;

    });

}