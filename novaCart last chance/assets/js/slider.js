// =====================================
// NOVACART HERO SLIDER
// =====================================

const slider = document.getElementById("slider");

if (slider) {

    const images = [

        "assets/image/hero/hero1.png",
        "assets/image/hero/hero2.png",
        "assets/image/hero/hero3.png"

    ];

    let current = 0;

    function changeSlide() {

        current++;

        if (current >= images.length) {

            current = 0;

        }

        slider.style.opacity = "0";

        setTimeout(function () {

            slider.src = images[current];

            slider.style.opacity = "1";

        }, 300);

    }

    setInterval(changeSlide, 5000);

}