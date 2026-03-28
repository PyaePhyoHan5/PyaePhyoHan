// SELECT CARD
const card = document.getElementById("card");

// GLOW FOLLOW MOUSE
card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(198,255,0,0.25), transparent 70%)`;
});

// RESET WHEN MOUSE LEAVES
card.addEventListener("mouseleave", () => {
    card.style.background = "none";
});


// OPTIONAL 🔥 CLICK IMAGE → GO TO SPORTS PAGE
card.addEventListener("click", () => {
    window.location.href = "sports.html";
});


// OPTIONAL 🔥 AUTO ACTIVE NAV LINK
const links = document.querySelectorAll(".nav-links a");

links.forEach(link => {
    if (link.href === window.location.href) {
        link.classList.add("active");
    }
});