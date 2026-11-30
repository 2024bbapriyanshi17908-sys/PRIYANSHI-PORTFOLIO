// Welcome message in browser console
console.log("Welcome to Priyanshi Wadhwa's Portfolio!");

// Display current year in footer
const footer = document.querySelector("footer");

const year = new Date().getFullYear();

if (footer) {
    footer.innerHTML = `
        <p>© ${year} Priyanshi Wadhwa | Personal Portfolio</p>
        <p>Designed using HTML, CSS and JavaScript</p>
    `;
}

// Smooth navigation
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function(event) {
        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            event.preventDefault();
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});