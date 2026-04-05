document.addEventListener("DOMContentLoaded", () => {

  const toggle = document.getElementById("pricingToggle");
  const prices = document.querySelectorAll(".amount");

  // Load saved state
  const savedMode = localStorage.getItem("pricing-mode");

  if (savedMode === "yearly") {
    toggle.checked = true;
    updatePrices("yearly");
  } else {
    updatePrices("monthly");
  }


  // Toggle event
  toggle.addEventListener("change", () => {

    const mode = toggle.checked ? "yearly" : "monthly";

    updatePrices(mode);

    localStorage.setItem("pricing-mode", mode);

  });


  // Price update function
  function updatePrices(mode) {

    prices.forEach(price => {

      const newValue = price.dataset[mode];

      // Fade out
      price.style.opacity = 0;

      setTimeout(() => {

        price.textContent = `$${newValue}`;

        // Fade in
        price.style.opacity = 1;

      }, 150);

    });

  }

});