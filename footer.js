document.addEventListener("DOMContentLoaded", () => {
    const footerContainer = document.getElementById("footer-placeholder");
    
    if (footerContainer) {
        footerContainer.innerHTML = `
            <footer>
                <p>© 2026 Tamara Ottaviani | GIS & Spatial Data Portfolio v 1.4</p>
            </footer>
        `;
    }
});
