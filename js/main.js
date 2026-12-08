function render() {
    let path = location.pathname;

    const page = path === "/"
        ? "landing"
        : path.split("/").filter(Boolean)[0];

    document.querySelectorAll(".page").forEach(section => {
        section.classList.toggle(
            "active",
            section.id === page
        );
    });
}

// Intercept navigation
document.addEventListener("click", event => {
    const toggle = document.querySelector("#toggle");
    const menuToggle = document.querySelector("#menuToggle");

    // Close mobile menu when clicking outside navigation
    if (
        toggle.checked &&
        !menuToggle.contains(event.target)
    ) {
        toggle.checked = false;
    }

    const link = event.target.closest("a[data-link]");

    if (!link) return;

    // Ignore modified clicks and external targets
    if (
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey ||
        event.button !== 0
    ) return;

    event.preventDefault();

    history.pushState({}, "", link.href);

    render();
});

// Browser back/forward
window.addEventListener("popstate", render);

// Initial page
render();
