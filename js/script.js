
// =========================
// Project Data
// =========================

const projects = [

    {
        title: "Dideban",
        category: ["networking", "web"],
        description:
            "A network and data center monitoring dashboard built to visualize infrastructure information and monitoring data.",
        technologies: ["HTML", "CSS", "JavaScript", "Highcharts"],
        icon: "⌘",
        github: "https://github.com/aminsalarvand",
        demo: ""
    }

    // Add more projects here:
    //
    // {
    //     title: "Project Name",
    //     category: ["security"],
    //     description: "Project description goes here.",
    //     technologies: ["Python", "Linux"],
    //     icon: "🔒",
    //     github: "https://github.com/username/repository",
    //     demo: "https://example.com"
    // }

];


// =========================
// Render Projects
// =========================

const projectsGrid = document.getElementById("projectsGrid");

function renderProjects(filter = "all") {

    const filteredProjects = projects.filter(project => {

        return filter === "all" ||
            project.category.includes(filter);

    });

    if (filteredProjects.length === 0) {

        projectsGrid.innerHTML = `
            <div class="no-projects">
                No projects found in this category.
            </div>
        `;

        return;
    }

    projectsGrid.innerHTML = filteredProjects.map(project => {

        const technologies = project.technologies
            .map(tech => `<span>${tech}</span>`)
            .join("");

        const githubLink = project.github
            ? `<a href="${project.github}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>`
            : "";

        const demoLink = project.demo
            ? `<a href="${project.demo}" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>`
            : "";

        return `
            <article class="project-card">

                <div class="project-top">

                    <div class="project-icon">
                        ${project.icon}
                    </div>

                    <span class="project-category">
                        ${project.category.join(" / ")}
                    </span>

                </div>

                <h3>${project.title}</h3>

                <p>${project.description}</p>

                <div class="project-tech">
                    ${technologies}
                </div>

                <div class="project-links">
                    ${githubLink}
                    ${demoLink}
                </div>

            </article>
        `;

    }).join("");

}


// =========================
// Project Filters
// =========================

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const selectedFilter = button.dataset.filter;

        renderProjects(selectedFilter);

    });

});


// =========================
// Mobile Navigation
// =========================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("show");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";

});


// Close mobile menu after clicking a link

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("show");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    });

});


// =========================
// Current Year
// =========================

document.getElementById("currentYear").textContent =
    new Date().getFullYear();


// =========================
// Initialize Website
// =========================

renderProjects();
