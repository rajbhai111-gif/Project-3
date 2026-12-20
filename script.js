
document.addEventListener("DOMContentLoaded", function () {

    var monthlyBtn = document.getElementById("monthly");
    var yearlyBtn = document.getElementById("yearly");

    var prices = document.querySelectorAll(".price");

    if (!monthlyBtn || !yearlyBtn) {
        console.error("Monthly or Yearly button not found!");
        return;
    }

    function setPeriod(period) {

        prices.forEach(function (price) {

            var amount = price.querySelector(".amount");
            var unit = price.querySelector(".unit");

            if (!amount || !unit) return;

            if (period === "monthly") {
                amount.textContent = "₹" + price.dataset.monthly;
                unit.textContent = "/ month";
            } else {
                amount.textContent = "₹" + price.dataset.yearly;
                unit.textContent = "/ year";
            }

        });

        monthlyBtn.classList.toggle("active", period === "monthly");
        yearlyBtn.classList.toggle("active", period === "yearly");

        monthlyBtn.setAttribute("aria-pressed", String(period === "monthly"));
        yearlyBtn.setAttribute("aria-pressed", String(period === "yearly"));

    }

    monthlyBtn.addEventListener("click", function () {
        setPeriod("monthly");
    });

    yearlyBtn.addEventListener("click", function () {
        setPeriod("yearly");
    });

    setPeriod("monthly");

});

