function Card(title, price, features) {

    const card = document.createElement("div");
    card.className = "pricing";

    const h2 = document.createElement("h2");
    h2.className = "title";
    h2.textContent = title;

    const p = document.createElement("p");
    p.className = "price";
    p.textContent = price;

    const ul = document.createElement("ul");
    ul.className = "features";

    features.forEach(feature => {
        const li = document.createElement("li");
        li.textContent = feature;
        ul.appendChild(li);
    });

    const btn = document.createElement("button");
    btn.className = "btn";
    btn.textContent = "Start Trial";

    card.appendChild(h2);
    card.appendChild(p);
    card.appendChild(ul);
    card.appendChild(btn);

    return card;
}

// 👉 UTILISATION (on peut réutiliser le composant)
const app = document.getElementById("app");

app.appendChild(
    Card("Basic Plan", "$9.99 /month", [
        "1 GB Storage",
        "Basic Support",
        "All Core Features"
    ])
);

app.appendChild(
  Card("Pro Plan", "$19.99", ["All Basic features", "Feature 4", "Feature 5"])
);



