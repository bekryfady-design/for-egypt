document.addEventListener("DOMContentLoaded", function () {

    // زر "لجان الأسرة"
    const mainButton = document.querySelector(".committee");

    // أزرار اللجان
    const summaries = document.querySelectorAll(
        ".definition details > summary"
    );


    /* =========================
       تأثير الضغط على زر لجان الأسرة
    ========================= */

    if (mainButton) {

        mainButton.addEventListener("pointerdown", function (event) {

            createRipple(this, event);

            this.classList.add("button-clicked");

            setTimeout(() => {
                this.classList.remove("button-clicked");
            }, 180);

        });

    }


    /* =========================
       تأثير الضغط على أزرار اللجان
    ========================= */

    summaries.forEach(function (summary) {

        summary.addEventListener("pointerdown", function (event) {

            createRipple(this, event);

            this.classList.add("button-clicked");

            setTimeout(() => {
                this.classList.remove("button-clicked");
            }, 180);

        });

    });


    /* =========================
       فتح لجنة واحدة فقط
    ========================= */

    const committees = document.querySelectorAll(
        ".definition details"
    );

    committees.forEach(function (committee) {

        committee.addEventListener("toggle", function () {

            if (committee.open) {

                committees.forEach(function (otherCommittee) {

                    if (otherCommittee !== committee) {
                        otherCommittee.open = false;
                    }

                });

            }

        });

    });


    /* =========================
       إنشاء تأثير Ripple
    ========================= */

    function createRipple(element, event) {

        const ripple = document.createElement("span");

        ripple.classList.add("ripple");

        const rect = element.getBoundingClientRect();

        const size = Math.max(
            rect.width,
            rect.height
        );

        ripple.style.width = size + "px";
        ripple.style.height = size + "px";

        ripple.style.left =
            (event.clientX - rect.left - size / 2) + "px";

        ripple.style.top =
            (event.clientY - rect.top - size / 2) + "px";

        element.appendChild(ripple);

        setTimeout(function () {
            ripple.remove();
        }, 600);

    }

});