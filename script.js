
    document.addEventListener("DOMContentLoaded", () => {

    const items = document.querySelectorAll(".cart-item");

    function updateTotal() {
        let grand = 0;

        items.forEach(item => {
            const price = parseInt(item.dataset.price);
            const qty = parseInt(item.querySelector(".qty").textContent);
            const itemTotal = price * qty;

            item.querySelector(".item-total").textContent = "₹" + itemTotal;
            grand += itemTotal;
        });

        document.getElementById("grandTotal").textContent = "₹" + grand;
    }

    items.forEach(item => {
        const qtyEl = item.querySelector(".qty");
        const plus = item.querySelector(".plus");
        const minus = item.querySelector(".minus");

        plus.addEventListener("click", () => {
            qtyEl.textContent = parseInt(qtyEl.textContent) + 1;
            updateTotal();
        });

        minus.addEventListener("click", () => {
            let current = parseInt(qtyEl.textContent);
            if (current > 1) {
                qtyEl.textContent = current - 1;
                updateTotal();
            }
        });
    });

    updateTotal();
 });

document.querySelectorAll(".heart-icon").forEach(function(icon){
    icon.addEventListener("click", function () {

        if (this.classList.contains("bi-heart")) {
            this.classList.remove("bi-heart");
            this.classList.add("bi-heart-fill");
            this.style.color = "red";    // filled heart color
        } else {
            this.classList.remove("bi-heart-fill");
            this.classList.add("bi-heart");
            this.style.color = "black";  // normal outline
        }

    });
});

 // ---- SCROLL BOX MOUSE SCROLL ----
let scrollBox = document.getElementById("cardContaineers");

// Enable vertical scrolling using mouse wheel
scrollBox.addEventListener("wheel", function (e) {
    e.preventDefault();                 // Stop page scroll
    scrollBox.scrollTop += e.deltaY;    // Scroll inside card box
});

