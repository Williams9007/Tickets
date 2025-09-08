// Sample Flight Deals
const deals = [
  { route: "Accra → New York", price: "$499", img: "images/NYCSkyline.jpg" },
  { route: "London → Chicago", price: "$399", img: "images/Chicago-Skyline.jpg" },
  { route: "Paris → Los Angeles", price: "$450", img: "images/LA-Skyline.jpg" },
  { route: "Dubai → Houston", price: "$520", img: "images/Houston skyline.jpg" }
];

// Inject deals dynamically
const dealsGrid = document.querySelector(".deals-grid");

deals.forEach(deal => {
  const card = document.createElement("div");
  card.classList.add("deal-card");
  card.innerHTML = `
    <img src="${deal.img}" alt="${deal.route}">
    <h3>${deal.route}</h3>
    <p>Starting from <strong>${deal.price}</strong></p>
    <a href="https://wa.me/12103761886" class="cta-btn">Book Now</a>
  `;
  dealsGrid.appendChild(card);
});



