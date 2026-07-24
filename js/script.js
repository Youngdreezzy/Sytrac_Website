// /* =====================================================
//    INITIALIZE AOS
// ===================================================== */

// AOS.init({
//     duration: 800,
//     once: true,
//     offset: 100
// });


// /* =====================================================
//    MOBILE MENU
// ===================================================== */

// const menuToggle = document.getElementById("menuToggle");
// const navbar = document.querySelector(".navbar");

// if (menuToggle) {

//     menuToggle.addEventListener("click", function () {

//         navbar.classList.toggle("active");

//         const icon = menuToggle.querySelector("i");

//         if (navbar.classList.contains("active")) {

//             icon.classList.remove("fa-bars");

//             icon.classList.add("fa-xmark");

//         } else {

//             icon.classList.remove("fa-xmark");

//             icon.classList.add("fa-bars");

//         }

//     });

// }


// /* Close menu when clicking a link */

// document.querySelectorAll(".nav-links a").forEach(link => {

//     link.addEventListener("click", function () {

//         navbar.classList.remove("active");

//         const icon = menuToggle.querySelector("i");

//         icon.classList.remove("fa-xmark");

//         icon.classList.add("fa-bars");

//     });

// });


// /* =====================================================
//    HERO SLIDER
// ===================================================== */

// const heroSlides = document.querySelectorAll(".hero-slide");

// const heroDots = document.querySelectorAll(".dot");

// const nextButton = document.getElementById("heroNext");

// const prevButton = document.getElementById("heroPrev");

// let currentSlide = 0;

// let slideInterval;


// function showHeroSlide(index) {

//     heroSlides.forEach(slide => {

//         slide.classList.remove("active");

//     });


//     heroDots.forEach(dot => {

//         dot.classList.remove("active");

//     });


//     if (index >= heroSlides.length) {

//         currentSlide = 0;

//     }


//     if (index < 0) {

//         currentSlide = heroSlides.length - 1;

//     }


//     heroSlides[currentSlide].classList.add("active");

//     heroDots[currentSlide].classList.add("active");

// }


// function nextSlide() {

//     currentSlide++;

//     showHeroSlide(currentSlide);

// }


// function previousSlide() {

//     currentSlide--;

//     showHeroSlide(currentSlide);

// }


// /* Next */

// if (nextButton) {

//     nextButton.addEventListener("click", function () {

//         nextSlide();

//         resetSlider();

//     });

// }


// /* Previous */

// if (prevButton) {

//     prevButton.addEventListener("click", function () {

//         previousSlide();

//         resetSlider();

//     });

// }


// /* Dots */

// heroDots.forEach((dot, index) => {

//     dot.addEventListener("click", function () {

//         currentSlide = index;

//         showHeroSlide(currentSlide);

//         resetSlider();

//     });

// });


// /* Auto slider */

// function startSlider() {

//     slideInterval = setInterval(nextSlide, 6000);

// }


// function resetSlider() {

//     clearInterval(slideInterval);

//     startSlider();

// }


// startSlider();


// /* =====================================================
//    COUNTER ANIMATION
// ===================================================== */

// const counters = document.querySelectorAll(".counter");

// let counterStarted = false;


// function startCounters() {

//     if (counterStarted) return;

//     const statsSection =
//         document.querySelector(".stats-section");

//     if (!statsSection) return;


//     const sectionTop =
//         statsSection.getBoundingClientRect().top;


//     const screenHeight =
//         window.innerHeight;


//     if (sectionTop < screenHeight - 100) {

//         counterStarted = true;


//         counters.forEach(counter => {

//             const target =
//                 parseInt(counter.dataset.target);


//             let count = 0;


//             const increment =
//                 Math.ceil(target / 100);


//             function updateCounter() {

//                 count += increment;


//                 if (count >= target) {

//                     counter.innerText = target;

//                     return;

//                 }


//                 counter.innerText = count;


//                 setTimeout(
//                     updateCounter,
//                     20
//                 );

//             }


//             updateCounter();

//         });

//     }

// }


// window.addEventListener(
//     "scroll",
//     startCounters
// );


// /* =====================================================
//    FAQ ACCORDION
// ===================================================== */

// const faqItems =
//     document.querySelectorAll(".faq-item");


// faqItems.forEach(item => {

//     const question =
//         item.querySelector(".faq-question");


//     question.addEventListener(
//         "click",
//         function () {


//             faqItems.forEach(otherItem => {

//                 if (otherItem !== item) {

//                     otherItem.classList.remove(
//                         "active"
//                     );

//                 }

//             });


//             item.classList.toggle("active");


//         }
//     );

// });


// /* =====================================================
//    BACK TO TOP
// ===================================================== */

// const backToTop =
//     document.getElementById("backToTop");


// window.addEventListener(
//     "scroll",
//     function () {


//         if (window.scrollY > 500) {

//             backToTop.classList.add("show");

//         } else {

//             backToTop.classList.remove("show");

//         }


//     }
// );


// if (backToTop) {

//     backToTop.addEventListener(
//         "click",
//         function () {

//             window.scrollTo({

//                 top: 0,

//                 behavior: "smooth"

//             });

//         }
//     );

// }


// /* =====================================================
//    PAUSE HERO SLIDER ON HOVER
// ===================================================== */

// const heroSection =
//     document.querySelector(".hero-section");


// if (heroSection) {

//     heroSection.addEventListener(
//         "mouseenter",
//         function () {

//             clearInterval(slideInterval);

//         }
//     );


//     heroSection.addEventListener(
//         "mouseleave",
//         function () {

//             startSlider();

//         }
//     );

// }


// /* =====================================================
//    PREVENT EMPTY LINKS
// ===================================================== */

// document.querySelectorAll('a[href="#"]').forEach(link => {

//     link.addEventListener("click", function(event) {

//         event.preventDefault();

//     });

// });













/* =====================================================
   SYTRAC NIGERIA LIMITED
   MAIN JAVASCRIPT
===================================================== */


/* =====================================================
   WAIT FOR DOM
===================================================== */

document.addEventListener("DOMContentLoaded", function () {


    /* =================================================
       MOBILE NAVIGATION
    ================================================= */

    const menuToggle =
        document.getElementById("menuToggle");

    const navbar =
        document.querySelector(".navbar");


    if (menuToggle && navbar) {

        menuToggle.addEventListener(
            "click",
            function () {

                navbar.classList.toggle("active");

                const icon =
                    menuToggle.querySelector("i");

                if (navbar.classList.contains("active")) {

                    icon.classList.remove(
                        "fa-bars"
                    );

                    icon.classList.add(
                        "fa-xmark"
                    );

                } else {

                    icon.classList.remove(
                        "fa-xmark"
                    );

                    icon.classList.add(
                        "fa-bars"
                    );

                }

            }
        );

    }



    /* =================================================
       CLOSE MOBILE MENU WHEN LINK IS CLICKED
    ================================================= */

    const navItems =
        document.querySelectorAll(
            ".nav-links a"
        );


    navItems.forEach(function (link) {

        link.addEventListener(
            "click",
            function () {

                if (navbar) {

                    navbar.classList.remove(
                        "active"
                    );

                }


                if (menuToggle) {

                    const icon =
                        menuToggle.querySelector(
                            "i"
                        );


                    if (icon) {

                        icon.classList.remove(
                            "fa-xmark"
                        );

                        icon.classList.add(
                            "fa-bars"
                        );

                    }

                }

            }
        );

    });



    /* =================================================
       HERO SLIDER
    ================================================= */

    const heroSlides =
        document.querySelectorAll(
            ".hero-slide"
        );

    const heroDots =
        document.querySelectorAll(
            ".hero-dots .dot"
        );

    const nextButton =
        document.querySelector(
            ".hero-next"
        );

    const prevButton =
        document.querySelector(
            ".hero-prev"
        );


    let currentSlide = 0;

    let heroInterval;


    function showSlide(index) {

        if (!heroSlides.length) {
            return;
        }


        if (index >= heroSlides.length) {

            currentSlide = 0;

        } else if (index < 0) {

            currentSlide =
                heroSlides.length - 1;

        } else {

            currentSlide = index;

        }


        heroSlides.forEach(
            function (slide, i) {

                slide.classList.toggle(
                    "active",
                    i === currentSlide
                );

            }
        );


        heroDots.forEach(
            function (dot, i) {

                dot.classList.toggle(
                    "active",
                    i === currentSlide
                );

            }
        );

    }



    function nextSlide() {

        showSlide(
            currentSlide + 1
        );

    }



    function previousSlide() {

        showSlide(
            currentSlide - 1
        );

    }



    function startHeroSlider() {

        if (heroSlides.length > 1) {

            heroInterval =
                setInterval(
                    nextSlide,
                    6000
                );

        }

    }



    function restartHeroSlider() {

        clearInterval(
            heroInterval
        );

        startHeroSlider();

    }



    if (heroSlides.length) {

        showSlide(0);

        startHeroSlider();


        if (nextButton) {

            nextButton.addEventListener(
                "click",
                function () {

                    nextSlide();

                    restartHeroSlider();

                }
            );

        }


        if (prevButton) {

            prevButton.addEventListener(
                "click",
                function () {

                    previousSlide();

                    restartHeroSlider();

                }
            );

        }


        heroDots.forEach(
            function (dot, index) {

                dot.addEventListener(
                    "click",
                    function () {

                        showSlide(index);

                        restartHeroSlider();

                    }
                );

            }
        );

    }



    /* =================================================
       FAQ ACCORDION
    ================================================= */

    const faqQuestions =
        document.querySelectorAll(
            ".faq-question"
        );


    faqQuestions.forEach(
        function (question) {

            question.addEventListener(
                "click",
                function () {


                    const faqItem =
                        question.closest(
                            ".faq-item"
                        );


                    if (!faqItem) {
                        return;
                    }


                    const isActive =
                        faqItem.classList.contains(
                            "active"
                        );


                    /*
                       Close all FAQ items
                    */

                    document
                        .querySelectorAll(
                            ".faq-item"
                        )
                        .forEach(
                            function (item) {

                                item.classList.remove(
                                    "active"
                                );

                            }
                        );


                    /*
                       Open selected item
                    */

                    if (!isActive) {

                        faqItem.classList.add(
                            "active"
                        );

                    }

                }
            );

        }
    );



    /* =================================================
       BACK TO TOP
    ================================================= */

    const backToTop =
        document.getElementById(
            "backToTop"
        );


    if (backToTop) {


        window.addEventListener(
            "scroll",
            function () {


                if (
                    window.scrollY > 400
                ) {

                    backToTop.classList.add(
                        "show"
                    );

                } else {

                    backToTop.classList.remove(
                        "show"
                    );

                }

            }
        );


        backToTop.addEventListener(
            "click",
            function () {


                window.scrollTo({

                    top: 0,

                    behavior: "smooth"

                });


            }
        );

    }



    /* =================================================
       COUNTER ANIMATION
    ================================================= */

    const counters =
        document.querySelectorAll(
            ".counter"
        );


    let countersStarted = false;


    function animateCounters() {


        if (countersStarted) {
            return;
        }


        if (!counters.length) {
            return;
        }


        const firstCounter =
            counters[0];


        const counterPosition =
            firstCounter.getBoundingClientRect()
            .top;


        const windowHeight =
            window.innerHeight;


        if (
            counterPosition <
            windowHeight - 100
        ) {


            countersStarted = true;


            counters.forEach(
                function (counter) {


                    const target =
                        parseInt(
                            counter.dataset.target ||
                            counter.innerText
                        );


                    let current = 0;


                    const duration = 2000;


                    const increment =
                        target /
                        (duration / 20);


                    const timer =
                        setInterval(
                            function () {


                                current +=
                                    increment;


                                if (
                                    current >=
                                    target
                                ) {


                                    current =
                                        target;


                                    clearInterval(
                                        timer
                                    );

                                }


                                counter.innerText =
                                    Math.floor(
                                        current
                                    );


                            },
                            20
                        );


                }
            );

        }

    }



    window.addEventListener(
        "scroll",
        animateCounters
    );


    animateCounters();



    /* =================================================
       SMOOTH SCROLL
    ================================================= */

    const smoothLinks =
        document.querySelectorAll(
            'a[href^="#"]'
        );


    smoothLinks.forEach(
        function (link) {


            link.addEventListener(
                "click",
                function (event) {


                    const targetId =
                        this.getAttribute(
                            "href"
                        );


                    if (
                        targetId === "#" ||
                        !targetId
                    ) {

                        return;

                    }


                    const targetElement =
                        document.querySelector(
                            targetId
                        );


                    if (
                        targetElement
                    ) {


                        event.preventDefault();


                        const header =
                            document.querySelector(
                                ".main-header"
                            );


                        const headerHeight =
                            header
                                ? header.offsetHeight
                                : 0;


                        const position =
                            targetElement
                                .getBoundingClientRect()
                                .top
                            +
                            window.scrollY
                            -
                            headerHeight;


                        window.scrollTo({

                            top: position,

                            behavior: "smooth"

                        });


                    }

                }
            );

        }
    );



    /* =================================================
       CONTACT FORM -> WHATSAPP
    ================================================= */

    const quoteForm =
        document.getElementById(
            "quoteForm"
        );


    if (quoteForm) {


        quoteForm.addEventListener(
            "submit",
            function (event) {


                event.preventDefault();


                const name =
                    document.getElementById(
                        "name"
                    )?.value.trim();


                const phone =
                    document.getElementById(
                        "phone"
                    )?.value.trim();


                const email =
                    document.getElementById(
                        "email"
                    )?.value.trim();


                const service =
                    document.getElementById(
                        "service"
                    )?.value;


                const capacity =
                    document.getElementById(
                        "capacity"
                    )?.value;


                const property =
                    document.getElementById(
                        "property"
                    )?.value;


                const message =
                    document.getElementById(
                        "message"
                    )?.value.trim();



                if (
                    !name ||
                    !phone ||
                    !service ||
                    !message
                ) {


                    alert(
                        "Please fill in all required fields."
                    );


                    return;

                }



                const whatsappMessage =

`Hello Sytrac Nigeria Limited,

I would like to request a quotation.

--------------------------------

CUSTOMER DETAILS

Name: ${name}

Phone: ${phone}

Email: ${email || "Not provided"}

--------------------------------

PROJECT DETAILS

Service Required: ${service}

Solar Capacity: ${capacity || "Not applicable"}

Property Type: ${property || "Not specified"}

--------------------------------

PROJECT DESCRIPTION

${message}

--------------------------------

Thank you.`;


                const whatsappNumber =
                    "2348137642603";


                const whatsappURL =

                    "https://wa.me/"
                    +
                    whatsappNumber
                    +
                    "?text="
                    +
                    encodeURIComponent(
                        whatsappMessage
                    );


                window.open(
                    whatsappURL,
                    "_blank"
                );


            }
        );

    }



    /* =================================================
       ACTIVE NAVIGATION LINK
    ================================================= */

    const currentPage =
        window.location.pathname
        .split("/")
        .pop();


    const navigationLinks =
        document.querySelectorAll(
            ".nav-links a"
        );


    navigationLinks.forEach(
        function (link) {


            const linkPage =
                link.getAttribute(
                    "href"
                );


            if (
                linkPage ===
                currentPage
            ) {


                link.classList.add(
                    "active"
                );


            }


        }
    );



    /* =================================================
       IMAGE LAZY LOADING
    ================================================= */

    const images =
        document.querySelectorAll(
            "img"
        );


    images.forEach(
        function (image) {

            if (
                !image.hasAttribute(
                    "loading"
                )
            ) {

                image.setAttribute(
                    "loading",
                    "lazy"
                );

            }

        }
    );



    /* =================================================
       DISABLE LAZY LOADING FOR HERO IMAGES
    ================================================= */

    const heroBackgrounds =
        document.querySelectorAll(
            ".hero-background"
        );


    heroBackgrounds.forEach(
        function (hero) {

            hero.style.willChange =
                "transform";

        }
    );



    /* =================================================
       DROPDOWN MOBILE SUPPORT
    ================================================= */

    const dropdowns =
        document.querySelectorAll(
            ".dropdown"
        );


    dropdowns.forEach(
        function (dropdown) {


            const dropdownLink =
                dropdown.querySelector(
                    ":scope > a"
                );


            if (!dropdownLink) {
                return;
            }


            dropdownLink.addEventListener(
                "click",
                function (event) {


                    if (
                        window.innerWidth <=
                        900
                    ) {


                        event.preventDefault();


                        dropdown.classList.toggle(
                            "open"
                        );


                        const menu =
                            dropdown.querySelector(
                                ".dropdown-menu"
                            );


                        if (menu) {


                            if (
                                dropdown.classList.contains(
                                    "open"
                                )
                            ) {

                                menu.style.display =
                                    "block";

                            } else {

                                menu.style.display =
                                    "none";

                            }


                        }


                    }

                }
            );

        }
    );



    /* =================================================
       RESIZE HANDLER
    ================================================= */

    window.addEventListener(
        "resize",
        function () {


            if (
                window.innerWidth >
                900
            ) {


                if (navbar) {

                    navbar.classList.remove(
                        "active"
                    );

                }


                if (menuToggle) {


                    const icon =
                        menuToggle.querySelector(
                            "i"
                        );


                    if (icon) {

                        icon.classList.remove(
                            "fa-xmark"
                        );

                        icon.classList.add(
                            "fa-bars"
                        );

                    }


                }


                dropdowns.forEach(
                    function (dropdown) {


                        const menu =
                            dropdown.querySelector(
                                ".dropdown-menu"
                            );


                        if (menu) {

                            menu.style.display =
                                "";

                        }


                    }
                );

            }

        }
    );


});