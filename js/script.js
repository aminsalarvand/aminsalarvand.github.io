
// =====================================
// AMIN SALARVAND - PORTFOLIO
// =====================================


// =====================================
// Project Database
// =====================================

const projects = [

    {
        id: 1,
        title: "Dideban",
        category: ["networking", "web"],
        description:
            "A network and data center monitoring dashboard designed to visualize infrastructure information and monitoring data.",
        technologies: ["HTML", "CSS", "JavaScript", "Highcharts"],
        icon: "⌘",
        status: "Personal Project",
        sample: false,
        github: "https://github.com/aminsalarvand",
        demo: ""
    },

    {
        id: 2,
        title: "Network Monitoring System",
        category: ["networking"],
        description:
            "A sample concept for monitoring network devices, availability, performance and infrastructure health.",
        technologies: ["Python", "SNMP", "Networking"],
        icon: "⌘",
        status: "Sample",
        sample: true,
        github: "",
        demo: ""
    },

    {
        id: 3,
        title: "Network Security Analyzer",
        category: ["networking", "security"],
        description:
            "A sample project concept for analyzing network traffic and identifying potential security issues.",
        technologies: ["Python", "Network Security"],
        icon: "⌑",
        status: "Sample",
        sample: true,
        github: "",
        demo: ""
    },

    {
        id: 4,
        title: "Infrastructure Dashboard",
        category: ["networking", "web"],
        description:
            "A sample dashboard concept for presenting server status, resource utilization and infrastructure metrics.",
        technologies: ["JavaScript", "HTML", "CSS"],
        icon: "▦",
        status: "Sample",
        sample: true,
        github: "",
        demo: ""
    },

    {
        id: 5,
        title: "Portfolio Website",
        category: ["web"],
        description:
            "A responsive personal portfolio website featuring project cards, search, filtering and interactive components.",
        technologies: ["HTML", "CSS", "JavaScript"],
        icon: "◈",
        status: "Sample",
        sample: true,
        github: "",
        demo: ""
    },

    {
        id: 6,
        title: "API Management Tool",
        category: ["programming", "web"],
        description:
            "A sample application concept for organizing API endpoints and inspecting HTTP requests and responses.",
        technologies: ["JavaScript", "REST API"],
        icon: "{ }",
        status: "Sample",
        sample: true,
        github: "",
        demo: ""
    },

    {
        id: 7,
        title: "Security Log Analyzer",
        category: ["security", "programming"],
        description:
            "A sample tool concept for processing system logs and identifying unusual activity patterns.",
        technologies: ["Python", "Linux", "Security"],
        icon: "⌑",
        status: "Sample",
        sample: true,
        github: "",
        demo: ""
    },

    {
        id: 8,
        title: "Data Visualization",
        category: ["programming", "web"],
        description:
            "A sample data visualization project featuring interactive charts and analytical dashboards.",
        technologies: ["JavaScript", "Highcharts"],
        icon: "▥",
        status: "Sample",
        sample: true,
        github: "",
        demo: ""
    },

    {
        id: 9,
        title: "SDN Network Architecture",
        category: ["networking"],
        description:
            "A sample project concept exploring Software Defined Networking architecture and network management.",
        technologies: ["SDN", "OpenFlow", "Networking"],
        icon: "⌘",
        status: "Sample",
        sample: true,
        github: "",
        demo: ""
    },

    {
        id: 10,
        title: "System Administration Toolkit",
        category: ["programming", "security"],
        description:
            "A sample toolkit concept for automating routine system administration and infrastructure tasks.",
        technologies: ["Python", "Linux", "Bash"],
        icon: "</>",
        status: "Sample",
        sample: true,
        github: "",
        demo: ""
    }

];


// =====================================
// DOM Elements
// =====================================

const projectsGrid = document.getElementById("projectsGrid");

const searchInput = document.getElementById("projectSearch");

const sortSelect = document.getElementById("projectSort");

const filterButtons = document.querySelectorAll(".filter-btn");

const resultsCount = document.getElementById("resultsCount");

let activeFilter = "all";


// =====================================
// Project Statistics
// =====================================

function updateStatistics() {

    const totalProjects = projects.length;

    const categories = new Set(
        projects.flatMap(project => project.category)
    );

    const technologies = new Set(
        projects.flatMap(project => project.technologies)
    );

    animateCounter("totalProjects", totalProjects);

    animateCounter("totalCategories", categories.size);

    animateCounter("totalTechnologies", technologies.size);

}


function animateCounter(elementId, target) {

    const element = document.getElementById(elementId);

    const duration = 800;

    const startTime = performance.now();

    function update(currentTime) {

        const progress = Math.min(
            (currentTime - startTime) / duration,
            1
        );

        element.textContent = Math.floor(target * progress);

        if (progress < 1) {
            requestAnimationFrame(update);
        }

    }

    requestAnimationFrame(update);

}


// =====================================
// Project Rendering
// =====================================

function renderProjects() {

    const searchTerm = searchInput.value.toLowerCase().trim();

    let filteredProjects = projects.filter(project => {

        const matchesCategory =
            activeFilter === "all" ||
            project.category.includes(activeFilter);

        const searchableText = [
            project.title,
            project.description,
            ...project.technologies,
            ...project.category
        ].join(" ").toLowerCase();

        const matchesSearch =
            searchableText.includes(searchTerm);

        return matchesCategory && matchesSearch;

    });


    // Sorting

    const sortMode = sortSelect.value;

    if (sortMode === "name") {

        filteredProjects.sort((a, b) =>
            a.title.localeCompare(b.title)
        );

    }

    if (sortMode === "category") {

        filteredProjects.sort((a, b) =>
            a.category[0].localeCompare(b.category[0])
        );

    }


    // Results Counter

    resultsCount.textContent =
        `Showing ${filteredProjects.length} of ${projects.length} projects`;


    // Empty State

    if (filteredProjects.length === 0) {

        projectsGrid.innerHTML = `
            <div class="no-projects">
                <h3>No projects found</h3>
                <p>Try another search or category.</p>
            </div>
        `;

        return;

    }


    // Generate Cards

    projectsGrid.innerHTML = filteredProjects.map(project => {

        const technologies = project.technologies
            .map(tech => `<span>${tech}</span>`)
            .join("");

        const statusClass = project.sample ? "sample" : "";

        const githubLink = project.github
            ? `<a href="${project.github}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>`
            : "";

        const demoLink = project.demo
            ? `<a href="${project.demo}" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>`
            : "";

        const categoryNames = project.category.join(" / ");

        return `

            <article class="project-card">

                <div class="project-top">

                    <div class="project-icon">
                        ${project.icon}
                    </div>

                    <div>
                        <span class="project-status ${statusClass}">
                            ${project.status}
                        </span>
                    </div>

                </div>

                <span class="project-category">
                    ${categoryNames}
                </span>

                <h3>${project.title}</h3>

                <p>${project.description}</p>

                <div class="project-tech">
                    ${technologies}
                </div>

                <div class="project-links">

                    ${githubLink}

                    ${demoLink}

                    <button
                        class="project-details-btn"
                        data-id="${project.id}">
                        Details +
                    </button>

                </div>

            </article>

        `;

    }).join("");

}


// =====================================
// Search
// =====================================

searchInput.addEventListener("input", renderProjects);


// =====================================
// Sorting
// =====================================

sortSelect.addEventListener("change", renderProjects);


// =====================================
// Category Filters
// =====================================

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        activeFilter = button.dataset.filter;

        renderProjects();

    });

});


// =====================================
// Project Details Modal
// =====================================

const projectModal = document.getElementById("projectModal");

const modalClose = document.getElementById("modalClose");


function openProjectDetails(projectId) {

    const project = projects.find(
        item => item.id === Number(projectId)
    );

    if (!project) return;

    document.getElementById("modalTitle").textContent =
        project.title;

    document.getElementById("modalCategory").textContent =
        project.category.join(" / ").toUpperCase();

    document.getElementById("modalDescription").textContent =
        project.description;

    document.getElementById("modalTechnologies").innerHTML =
        project.technologies
            .map(tech => `<span>${tech}</span>`)
            .join("");

    const actions = [];

    if (project.github) {
        actions.push(`
            <a href="${project.github}"
               target="_blank"
               rel="noopener noreferrer">
               View GitHub ↗
            </a>
        `);
    }

    if (project.demo) {
        actions.push(`
            <a href="${project.demo}"
               target="_blank"
               rel="noopener noreferrer">
               Live Demo ↗
            </a>
        `);
    }

    document.getElementById("modalActions").innerHTML =
        actions.join("");

    projectModal.classList.add("show");

    projectModal.setAttribute("aria-hidden", "false");

    modalClose.focus();

    document.body.style.overflow = "hidden";

}


function closeProjectDetails() {

    projectModal.classList.remove("show");

    projectModal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

}


projectsGrid.addEventListener("click", event => {

    const button = event.target.closest(".project-details-btn");

    if (!button) return;

    openProjectDetails(button.dataset.id);

});


modalClose.addEventListener("click", closeProjectDetails);


projectModal.addEventListener("click", event => {

    if (event.target === projectModal) {
        closeProjectDetails();
    }

});


document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeProjectDetails();
    }

});


// =====================================
// Mobile Navigation
// =====================================

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");


menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("show");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";

});


document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("show");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    });

});


// =====================================
// Scroll Reveal Animation
// =====================================

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.animate(
                [
                    {
                        opacity: 0,
                        transform: "translateY(20px)"
                    },
                    {
                        opacity: 1,
                        transform: "translateY(0)"
                    }
                ],
                {
                    duration: 650,
                    easing: "ease-out",
                    fill: "both"
                }
            );

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});


document.querySelectorAll(
    ".skill-card, .about-content, .section-heading"
).forEach(element => {

    observer.observe(element);

});


// =====================================
// Current Year
// =====================================

document.getElementById("currentYear").textContent =
    new Date().getFullYear();


// =====================================
// Initialize
// =====================================

updateStatistics();

renderProjects();
