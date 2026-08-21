```javascript
// ===============================
// SHIVAM PAPER MART
// Website JavaScript
// ===============================


// ===============================
// CONTACT FORM
// ===============================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        // Page reload hone se rokna
        event.preventDefault();

        // Form values lena
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        // Basic validation
        if (name === "" || email === "" || message === "") {

            alert("Please fill in all the fields.");

            return;
        }

        // Success message
        alert(
            "Thank you, " +
            name +
            "! Your message has been received."
        );

        // Form clear karna
        contactForm.reset();

    });

}


// ===============================
// NAVIGATION
// ===============================

const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.forEach(function (item) {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });

});


// ===============================
// CURRENT YEAR
// ===============================

const footer = document.querySelector(".footer p");

if (footer) {

    const currentYear = new Date().getFullYear();

    footer.innerHTML =
        "&copy; " +
        currentYear +
        " Shivam Paper Mart. All Rights Reserved.";

}
```
