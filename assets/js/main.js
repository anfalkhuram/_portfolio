// moving dashes effect

$(function () {

    const spacing = 30;
    const lines = 5;

    $(".animated-section").each(function () {

        const section = $(this);
        const canvas = section.find(".bg-animation")[0];
        const ctx = canvas.getContext("2d");

        let dots = [];

        function resize() {
            canvas.width = section.width();
            canvas.height = section.height();
            createDots();
        }

        $(window).on("resize", resize);
        resize();



        function createDots() {

            dots = [];

            const centerX = section.width() / 2;
            const offsets = [-12, -6, 0, 6, 12];

            offsets.forEach((offset, index) => {

                dots.push({
                    x: centerX + offset * spacing,
                    y: Math.random() * canvas.height,

                    speed: 2 + Math.random() * 0.8,

                    direction: index % 2 === 0 ? 1 : -1
                });

            });
        }

        function drawLines() {
            ctx.strokeStyle = "rgba(0,0,0,0.08)";
            ctx.lineWidth = 1;

            dots.forEach(dot => {
                ctx.beginPath();
                ctx.moveTo(dot.x, 0);
                ctx.lineTo(dot.x, canvas.height);
                ctx.stroke();
            });
        }

        function drawDots() {
            ctx.fillStyle = "rgba(250,202,34,0.4)";

            dots.forEach(dot => {
                ctx.fillRect(dot.x - 1, dot.y, 4, 24);

                dot.y += dot.speed * dot.direction;

                if (dot.y > canvas.height) dot.y = 0;
                if (dot.y < 0) dot.y = canvas.height;
            });
        }

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            drawLines();
            drawDots();
            requestAnimationFrame(animate);
        }

        animate();

    });

});

//typewriter effect
$(function () {

    const texts = ["Full Stack Developer", "Laravel Developer", "Wordpress Developer", "UI/UX Designer"];
    const typeSpeed = 110;
    const deleteSpeed = 20;
    const pause = 1500;

    let i = 0;
    let j = 0;
    let deleting = false;

    const typeElement = $("#typewriter");

    function type() {

        const currentText = texts[i];

        if (!deleting) {
            typeElement.text(currentText.slice(0, j + 1));
            j++;

            if (j === currentText.length) {
                deleting = true;
                setTimeout(type, pause);
                return;
            }

        } else {

            typeElement.text(currentText.slice(0, j - 1));
            j--;

            if (j === 0) {
                deleting = false;
                i = (i + 1) % texts.length;
            }
        }
        setTimeout(type, deleting ? deleteSpeed : typeSpeed);
    }
    type();

});

// progress bar animation
$(function () {

    let animated = false;

    function animateSkills() {

        const sectionTop = $(".progress").first().offset().top;
        const scrollTop = $(window).scrollTop();
        const windowHeight = $(window).height();

        if (!animated && scrollTop + windowHeight > sectionTop) {

            $(".skill-bar-web").animate({ width: "85%" }, 500, "swing");
            $(".skill-bar-ui").animate({ width: "95%" }, 500, "swing");
            $(".skill-bar-laravel").animate({ width: "90%" }, 500, "swing");
            $(".skill-bar-english").animate({ width: "95%" }, 500, "swing");
            $(".skill-bar-frontend").animate({ width: "90%" }, 500, "swing");
            $(".skill-bar-urdu").animate({ width: "100%" }, 500, "swing");

            animated = true;
        }
    }
    // run on scroll
    $(window).on("scroll", animateSkills);
    // run once on page load (for refresh case)
    animateSkills();
});

// stats animation
$(function () {

    function animateCounter() {
        $('.stat-number').each(function () {
            var $this = $(this);
            var countTo = $this.data('count');
            if (!$this.hasClass('counted')) {
                $({ countNum: 0 }).animate({
                    countNum: countTo
                }, {
                    duration: 500,
                    step: function () {
                        $this.text(Math.floor(this.countNum) + "%");
                    },
                    complete: function () {
                        $this.text(countTo + "%");
                        $this.addClass('counted');
                    }
                });
            }
        });
    }

    function checkVisibility() {
        var statsSection = $('.stats-section');
        if (!statsSection.length) return;

        var viewportTop = $(window).scrollTop();
        var viewportBottom = viewportTop + $(window).height();
        var sectionTop = statsSection.offset().top;
        var sectionBottom = sectionTop + statsSection.outerHeight();

        if (sectionBottom > viewportTop && sectionTop < viewportBottom) {
            animateCounter();
        }
    }
    // Trigger on scroll
    $(window).on('scroll', checkVisibility);
    // Trigger immediately on page load
    animateCounter();
});

// FAQS

$(".faqs-bg").click(function () {
    var sign = $(this).find('.sign-span');

    if (sign.text() == "+") {
        sign.text("×");
    } else {
        sign.text("+");
    }
});

//owl carousel
// var owl = $('.owl-carousel');
// owl.owlCarousel({
//     items: 2,
//     loop: true,
//     margin: 30,
//     autoplay: true,
//     autoplayTimeout: 3000,
//     autoplayHoverPause: true
// });

$('.owl-carousel').owlCarousel({
    loop: true,
    margin: 10,
    responsiveClass: true,
    autoplay: true,
    autoplayTimeout: 3000,
    autoplayHoverPause: true,
    responsive: {
        0: {
            items: 1,
            nav: true,
            loop: true
        },
        600: {
            items: 2,
            nav: false,
            loop: true
        },
        1000: {
            items: 2,
            nav: true,
            loop: true
        }
    }
});

$("#xmark").click(function () {
    console.log("clicked");
});
// form validation
// Example starter JavaScript for disabling form submissions if there are invalid fields
(() => {
    'use strict'

    // Fetch all the forms we want to apply custom Bootstrap validation styles to
    const forms = document.querySelectorAll('.needs-validation')

    // Loop over them and prevent submission
    Array.from(forms).forEach(form => {
        form.addEventListener('submit', event => {
            if (!form.checkValidity()) {
                event.preventDefault()
                event.stopPropagation()
            }

            form.classList.add('was-validated')
        }, false)
    })
})()