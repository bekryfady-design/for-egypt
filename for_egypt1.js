document.addEventListener("DOMContentLoaded", () => {

    /* =========================
       جميع الأزرار
    ========================= */

    const buttons = document.querySelectorAll("nav a, nav details");


    /* =========================
       تأثير الضغط على الأزرار
    ========================= */

    buttons.forEach((button) => {

        button.addEventListener("click", () => {

            button.classList.add("button-clicked");

            setTimeout(() => {
                button.classList.remove("button-clicked");
            }, 180);

        });

    });


    /* =========================
       التحكم في القوائم المفتوحة
    ========================= */

    const details = document.querySelectorAll("nav details");

    details.forEach((currentDetails) => {

        currentDetails.addEventListener("toggle", () => {

            if (currentDetails.open) {

                details.forEach((otherDetails) => {

                    if (otherDetails !== currentDetails) {
                        otherDetails.open = false;
                    }

                });

            }

        });

    });


    /* =========================
       إغلاق القائمة عند الضغط خارجها
    ========================= */

    document.addEventListener("click", (event) => {

        details.forEach((detailsElement) => {

            if (
                detailsElement.open &&
                !detailsElement.contains(event.target)
            ) {
                detailsElement.open = false;
            }

        });

    });


    /* =========================
       تأثير Ripple احترافي
    ========================= */

    buttons.forEach((button) => {

        button.addEventListener("pointerdown", (event) => {

            const ripple = document.createElement("span");

            ripple.classList.add("ripple");

            const rect = button.getBoundingClientRect();

            const size = Math.max(rect.width, rect.height);

            ripple.style.width = `${size}px`;
            ripple.style.height = `${size}px`;

            ripple.style.left =
                `${event.clientX - rect.left - size / 2}px`;

            ripple.style.top =
                `${event.clientY - rect.top - size / 2}px`;

            button.appendChild(ripple);


            setTimeout(() => {
                ripple.remove();
            }, 600);

        });

    });


    /* =========================
       تحسين الروابط الخارجية
    ========================= */

    const externalLinks = document.querySelectorAll(
        'a[href^="http"]'
    );

    externalLinks.forEach((link) => {

        link.addEventListener("click", () => {

            link.style.opacity = "0.7";

            setTimeout(() => {
                link.style.opacity = "1";
            }, 250);

        });

    });

});