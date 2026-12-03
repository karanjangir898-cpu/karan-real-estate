
const properties = [
    {
        title: "Luxury Beachfront Villa",
        location: "Goa, India",
        price: 5000,
        category: "Trending",
        image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=700"
    },
    {
        title: "Mountain View Wooden House",
        location: "Manali, India",
        price: 3500,
        category: "Mountains",
        image: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=700"
    },
    {
        title: "Modern Luxury Apartment",
        location: "Jaipur, India",
        price: 2500,
        category: "Cities",
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=700"
    },
    {
        title: "Private Swimming Pool Villa",
        location: "Udaipur, India",
        price: 7000,
        category: "Pools",
        image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=700"
    },
    {
        title: "Beautiful Farm House",
        location: "Delhi, India",
        price: 4000,
        category: "Farms",
        image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=700"
    },
    {
        title: "Luxury Camping Tent",
        location: "Rishikesh, India",
        price: 1800,
        category: "Camping",
        image: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=700"
    },
    {
        title: "Beautiful Royal Castle",
        location: "Jodhpur, India",
        price: 9000,
        category: "Castles",
        image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=700"
    },
    {
        title: "Luxury Dome Stay",
        location: "Himachal, India",
        price: 5500,
        category: "Domes",
        image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=700"
    }
];

const grid = document.getElementById("propertyGrid");
const taxToggle = document.getElementById("taxToggle");
const searchInput = document.getElementById("searchInput");
const noResults = document.getElementById("noResults");

let selectedCategory = "All";

function renderProperties() {
    const search = searchInput.value.toLowerCase();

    const filtered = properties.filter(property => {
        const matchesCategory =
            selectedCategory === "All" ||
            property.category === selectedCategory ||
            (selectedCategory === "Rooms" && property.category === "Cities");

        const matchesSearch =
            property.title.toLowerCase().includes(search) ||
            property.location.toLowerCase().includes(search);

        return matchesCategory && matchesSearch;
    });

    grid.innerHTML = "";

    noResults.hidden = filtered.length !== 0;

    filtered.forEach(property => {
        const price = taxToggle.checked
            ? Math.round(property.price * 1.18)
            : property.price;

        const card = document.createElement("article");
        card.className = "property-card";

        card.innerHTML = `
            <div class="image-wrap">
                <img src="${property.image}" alt="${property.title}"
                     onerror="this.src='https://placehold.co/600x400?text=Property'">
                <button class="heart" aria-label="Add to favorites">♡</button>
            </div>
            <div class="card-info">
                <div class="card-title">${property.title}</div>
                <div class="card-location">${property.location}</div>
                <div class="card-price">
                    ₹${price.toLocaleString("en-IN")}
                    <small>/ night ${taxToggle.checked ? "(including GST)" : "+ 18% GST"}</small>
                </div>
            </div>
        `;

        const heart = card.querySelector(".heart");
        card.addEventListener("click", () => {
    localStorage.setItem("selectedProperty", JSON.stringify(property));
    window.location.href = "property.html";
});

        heart.addEventListener("click", event => {
            event.stopPropagation();
            heart.classList.toggle("liked");
            heart.textContent = heart.classList.contains("liked") ? "♥" : "♡";
        });

        grid.appendChild(card);
    });
}

document.querySelectorAll(".category").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelector(".category.active").classList.remove("active");
        button.classList.add("active");

        selectedCategory = button.dataset.category;
        renderProperties();
    });
});

taxToggle.addEventListener("change", renderProperties);
searchInput.addEventListener("input", renderProperties);
document.getElementById("searchBtn").addEventListener("click", renderProperties);

renderProperties();
