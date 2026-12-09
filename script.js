const plans = [
  {
    name: "Basic",
    description: "For individuals and small projects getting started.",
    monthlyPrice: 9,
    yearlyPrice: 86,
    cta: "Start with Basic",
    popular: false,
    features: [
      { text: "Up to 3 team members", included: true },
      { text: "5 active projects", included: true },
      { text: "10 GB secure storage", included: true },
      { text: "Advanced analytics", included: false },
      { text: "Priority support", included: false }
    ]
  },
  {
    name: "Pro",
    description: "For growing teams that want to do their best work.",
    monthlyPrice: 29,
    yearlyPrice: 278,
    cta: "Start your free trial",
    popular: true,
    features: [
      { text: "Up to 20 team members", included: true },
      { text: "Unlimited projects", included: true },
      { text: "100 GB secure storage", included: true },
      { text: "Advanced analytics", included: true },
      { text: "Priority support", included: true }
    ]
  },
  {
    name: "Enterprise",
    description: "For larger teams with advanced needs and security.",
    monthlyPrice: 79,
    yearlyPrice: 758,
    cta: "Talk to our team",
    popular: false,
    features: [
      { text: "Unlimited team members", included: true },
      { text: "Unlimited projects", included: true },
      { text: "Unlimited secure storage", included: true },
      { text: "Advanced analytics", included: true },
      { text: "Dedicated success manager", included: true }
    ]
  }
];

const cardsElement = document.querySelector("#pricing-cards");
const billingSwitch = document.querySelector(".billing__switch");
const billingLabels = document.querySelectorAll("[data-billing-label]");
const themeToggle = document.querySelector(".theme-toggle");
const root = document.documentElement;
const storageKeys = {
  billing: "northstar-billing",
  theme: "northstar-theme"
};

function readPreference(key, allowedValues, fallback) {
  try {
    const savedValue = localStorage.getItem(key);
    return allowedValues.includes(savedValue) ? savedValue : fallback;
  } catch {
    return fallback;
  }
}

function savePreference(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // The page still works when storage is disabled or unavailable.
  }
}

function getBillingCycle() {
  return billingSwitch.getAttribute("aria-checked") === "true" ? "yearly" : "monthly";
}

function renderPlans(billingCycle) {
  cardsElement.innerHTML = plans.map((plan) => {
    const isYearly = billingCycle === "yearly";
    const price = isYearly ? plan.yearlyPrice : plan.monthlyPrice;
    const period = isYearly ? "/year" : "/month";
    const billingNote = isYearly ? "Billed annually" : "Billed monthly";
    const ribbon = plan.popular
      ? '<span class="plan-card__ribbon">Most popular</span>'
      : plan.name === "Enterprise"
        ? `<span class="plan-card__ribbon plan-card__ribbon--value"${isYearly ? "" : " hidden"}>Best value</span>`
        : "";
    const features = plan.features.map((feature) => `
      <li class="plan-card__feature${feature.included ? "" : " plan-card__feature--excluded"}" aria-label="${feature.included ? "Included" : "Not included"}: ${feature.text}">
        <span class="plan-card__feature-icon" aria-hidden="true">${feature.included ? "✓" : "×"}</span>
        <span class="plan-card__feature-text">${feature.text}</span>
      </li>
    `).join("");

    return `
      <article class="plan-card${plan.popular ? " plan-card--popular" : ""}">
        ${ribbon}
        <p class="plan-card__eyebrow">${plan.name === "Pro" ? "For teams" : plan.name === "Enterprise" ? "For organizations" : "For starters"}</p>
        <h2 class="plan-card__name">${plan.name}</h2>
        <p class="plan-card__description">${plan.description}</p>
        <div class="plan-card__price-row" aria-label="$${price} ${period}">
          <span class="plan-card__price">$${price}</span>
          <span class="plan-card__period">${period}</span>
        </div>
        <p class="plan-card__billing-note">${billingNote}</p>
        <button class="plan-card__cta" type="button" data-plan="${plan.name}">${plan.cta}</button>
        <hr class="plan-card__divider">
        <h3 class="plan-card__features-title">What's included</h3>
        <ul class="plan-card__features">${features}</ul>
      </article>
    `;
  }).join("");
}

function updateBilling(cycle, shouldSave = true) {
  const isYearly = cycle === "yearly";
  billingSwitch.setAttribute("aria-checked", String(isYearly));
  billingLabels.forEach((label) => {
    label.classList.toggle("billing__option--active", label.dataset.billingLabel === cycle);
  });

  cardsElement.querySelectorAll(".plan-card__price").forEach((priceElement, index) => {
    priceElement.classList.add("plan-card__price--changing");
    window.setTimeout(() => {
      if (getBillingCycle() !== cycle) {
        return;
      }

      const plan = plans[index];
      const amount = isYearly ? plan.yearlyPrice : plan.monthlyPrice;
      const period = isYearly ? "/year" : "/month";
      priceElement.textContent = `$${amount}`;
      priceElement.closest(".plan-card__price-row").setAttribute("aria-label", `$${amount} ${period}`);
      priceElement.nextElementSibling.textContent = period;
      priceElement.closest(".plan-card").querySelector(".plan-card__billing-note").textContent =
        isYearly ? "Billed annually" : "Billed monthly";
      priceElement.classList.remove("plan-card__price--changing");
    }, 140);
  });

  const valueRibbon = cardsElement.querySelector(".plan-card__ribbon--value");
  if (valueRibbon) {
    valueRibbon.hidden = !isYearly;
  }

  if (shouldSave) {
    savePreference(storageKeys.billing, cycle);
  }
}

function updateTheme(theme, shouldSave = true) {
  root.dataset.theme = theme;
  const isDark = theme === "dark";
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} mode`);
  themeToggle.querySelector(".theme-toggle__label").textContent = isDark ? "Light mode" : "Dark mode";
  themeToggle.querySelector(".theme-toggle__icon").textContent = isDark ? "☼" : "◐";
  document.querySelector('meta[name="theme-color"]').setAttribute("content", isDark ? "#0c1220" : "#f5f7fc");

  if (shouldSave) {
    savePreference(storageKeys.theme, theme);
  }
}

const initialBilling = readPreference(storageKeys.billing, ["monthly", "yearly"], "monthly");
const initialTheme = readPreference(storageKeys.theme, ["light", "dark"], "light");

renderPlans(initialBilling);
updateBilling(initialBilling, false);
updateTheme(initialTheme, false);

billingSwitch.addEventListener("click", () => {
  updateBilling(getBillingCycle() === "yearly" ? "monthly" : "yearly");
});

themeToggle.addEventListener("click", () => {
  updateTheme(root.dataset.theme === "dark" ? "light" : "dark");
});
