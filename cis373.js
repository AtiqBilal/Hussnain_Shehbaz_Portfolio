

        function openModal(modalId) {

            const modal = document.getElementById(modalId);

            if (modal) {

                modal.classList.add("active");

                document.body.style.overflow = "hidden";

            }

        }

        function closeModal(modalId) {

            const modal = document.getElementById(modalId);

            if (modal) {

                modal.classList.remove("active");

                document.body.style.overflow = "";

            }

        }

        // Close popup when clicking outside the content

        document.querySelectorAll(".portfolio-modal").forEach(function (modal) {

            modal.addEventListener("click", function (event) {

                if (event.target === modal) {

                    modal.classList.remove("active");

                    document.body.style.overflow = "";

                }

            });

        });

        // Close popup using Escape key

        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {

                document.querySelectorAll(".portfolio-modal.active")
                    .forEach(function (modal) {

                        modal.classList.remove("active");

                    });

                document.body.style.overflow = "";

            }

        });

        // WEEK 8: RADIO BUTTON ALERT


        // WEEK 8: RADIO BUTTON ALERT

        const visitorRadios = document.querySelectorAll(
            'input[name="visitor_type"]'
        );

        visitorRadios.forEach(function (radio) {
            radio.addEventListener("change", function () {

                const selectedLabel = document.querySelector(
                    'label[for="' + this.id + '"]'
                );

                alert("You selected: " + selectedLabel.textContent.trim());
            });
        });


        // WEEK 8: CHECKBOX ALERTS

        const interestCheckboxes = document.querySelectorAll(
            'input[name="interest[]"]'
        );

        interestCheckboxes.forEach(function (checkbox) {
            checkbox.addEventListener("change", function () {

                if (this.checked) {
                    const selectedLabel = document.querySelector(
                        'label[for="' + this.id + '"]'
                    );

                    alert("You selected: " + selectedLabel.textContent.trim());
                }
            });
        });


        // WEEK 8: DROPDOWN ALERT

        const parkDropdown = document.getElementById("park_of_interest");

        parkDropdown.addEventListener("change", function () {

            if (this.value !== "") {
                const selectedText =
                    this.options[this.selectedIndex].text;

                alert("You selected: " + selectedText);
            }
        });


        // WEEK 8: OTHER PARK TEXTBOX ALERT

        const otherParkInput = document.getElementById("other_park");

        otherParkInput.addEventListener("change", function () {

            const selectedPark = parkDropdown.value;
            const enteredName = this.value.trim();

            if (selectedPark === "Other" && enteredName !== "") {
                alert("You entered: " + enteredName);
            }
        });



        // WEEK 8: CHECKBOX ALERTS

        document.querySelectorAll('input[type="checkbox"]').forEach(function (checkbox) {

            checkbox.addEventListener("change", function () {

                if (this.checked) {
                    const selectedLabel = document.querySelector(
                        'label[for="' + this.id + '"]'
                    );

                    alert("You selected: " + selectedLabel.textContent.trim());
                }

            });

        });


        // WEEK 8: DROPDOWN ALERT

        document.getElementById("park_of_interest").addEventListener("change", function () {

            const selectedPark = this.value;

            if (selectedPark !== "") {
                setTimeout(function () {
                    alert("You selected: " + selectedPark);
                }, 150);
            }

        });


        // WEEK 8: OTHER PARK TEXTBOX ALERT

        document.getElementById("other_park").addEventListener("change", function () {

            const selectedPark = document.getElementById("park_of_interest").value;
            const enteredName = this.value.trim();

            if (selectedPark === "Other" && enteredName !== "") {
                alert("You entered: " + enteredName);
            }

        });


        // WEEK 9: CUSTOM CONTACT FORM VALIDATION

        const contactForm = document.querySelector("#contact form");

        if (contactForm) {
            const fields = [
                {
                    input: document.getElementById("name"),
                    error: document.getElementById("name-error"),
                    emptyMessage: "Please enter your full name."
                },
                {
                    input: document.getElementById("email"),
                    error: document.getElementById("email-error"),
                    emptyMessage: "Please enter your email address."
                },
                {
                    input: document.getElementById("phone"),
                    error: document.getElementById("phone-error"),
                    emptyMessage: "Please enter your phone number."
                },
                {
                    input: document.getElementById("message"),
                    error: document.getElementById("message-error"),
                    emptyMessage: "Please enter a message."
                }
            ];

            function validateField(field) {
                const value = field.input.value.trim();
                let message = "";

                if (value === "") {
                    message = field.emptyMessage;
                } else if (field.input.id === "email") {
                    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailPattern.test(value)) {
                        message = "Please enter a valid email address.";
                    }
                } else if (field.input.id === "phone") {
                    const phonePattern = /^[0-9()+.\s-]{7,20}$/;
                    if (!phonePattern.test(value)) {
                        message = "Please enter a valid phone number.";
                    }
                }

                field.error.textContent = message;
                field.input.classList.toggle("invalid", message !== "");
                field.input.setAttribute("aria-invalid", message !== "" ? "true" : "false");

                return message === "";
            }

            fields.forEach(function (field) {
                field.input.addEventListener("blur", function () {
                    validateField(field);
                });

                field.input.addEventListener("input", function () {
                    if (field.error.textContent !== "") {
                        validateField(field);
                    }
                });
            });

            contactForm.addEventListener("submit", function (event) {
                let formIsValid = true;

                fields.forEach(function (field) {
                    if (!validateField(field)) {
                        formIsValid = false;
                    }
                });

                if (!formIsValid) {
                    event.preventDefault();
                    const firstInvalidField = contactForm.querySelector(".invalid");
                    if (firstInvalidField) {
                        firstInvalidField.focus();
                    }
                }
                // If all fields are valid, the browser follows the mailto: action
                // and opens the user's configured email application.
            });
        }

 