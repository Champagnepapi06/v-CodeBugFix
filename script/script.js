function createCard(title, price, features) {
  const container = document.getElementById("cards-container");

  const card = document.createElement("div");
  card.className = "pricing";

  const titleElem = document.createElement("h2");
  titleElem.className = "title";
  titleElem.textContent = title;

  const priceElem = document.createElement("p");
  priceElem.className = "price";
  priceElem.textContent = price;

  const ul = document.createElement("ul");
  ul.className = "features";
  features.forEach(f => {
    const li = document.createElement("li");
    li.textContent = f;
    ul.appendChild(li);
  });

  const button = document.createElement("button");
  button.className = "btn";
  button.textContent = "Start Trial";
  button.addEventListener("click", () => alert(`Trial started for ${title}`));

  card.appendChild(titleElem);
  card.appendChild(priceElem);
  card.appendChild(ul);
  card.appendChild(button);

  container.appendChild(card);
}

// Example usage:
createCard("Basic Plan", "$9.99 / month", ["1 GB Storage", "Basic Support", "All Core Features"]);
createCard("Pro Plan", "$19.99 / month", ["10 GB Storage", "Priority Support", "Advanced Features"]);
createCard("Premium Plan", "$29.99 / month", ["Unlimited Storage", "24/7 Support", "All Features Included"]);
