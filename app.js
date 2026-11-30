// app.js - CV data and hash-based SPA router
// Contact details and external destinations below are boilerplate placeholders.
const profileData = {
  name: "Yousif Alansari",
  title: "Full-Stack Software Engineer",
  summary:
    "Detail-oriented software engineer interested in building reliable, maintainable applications. Experienced in applying programming fundamentals and system design principles to improve user experience and operational efficiency. Enjoys learning new technologies and collaborating with teams to solve challenging problems.",
  location: "Manama, Bahrain",
  email: "hello@example.com",
  linkedin: "https://www.linkedin.com/in/example-profile",
  github: "https://github.com/example-user",
  skills: [
    "JavaScript", "Python", "Java", "HTML", "CSS", "PHP", "SQL", "NoSQL",
    "PostgreSQL", "MongoDB", "Firebase", "MySQL", "Express.js", "Node.js",
    "EJS", "Mongoose", "Git/GitHub", "Agile/Scrum", "Teamwork", "Arabic",
    "English",
  ],
  experience: [
    {
      role: "Intern",
      company: "Bapco Upstream",
      location: "Bahrain",
      period: "July 2025 - August 2025",
      description: [
        "Built a simulated full-stack web application as an independent internship project using Python, SQL, JavaScript, HTML, and CSS.",
        "Applied project planning practices with supervisor guidance, including requirements, task planning, and documentation.",
        "Organized project data in Microsoft Excel, including data entry, cleaning, and preparation for team needs.",
      ],
    },
    {
      role: "Software Engineering Immersive Bootcamp Fellow",
      company: "General Assembly",
      location: "Manama, Bahrain",
      period: "July 2025 - December 2025",
      description: [
        "Completed an immersive software engineering bootcamp and developed capstone and bootcamp projects.",
        "Worked on InFlow, Share-A-Ride, and Memory Match Challenge. Project repository links are placeholders until replaced with public URLs.",
      ],
    },
  ],
  projects: [
    {
      name: "InFlow",
      type: "Capstone Project",
      techStack: ["Software Engineering", "Web Application"],
      description: "A comprehensive invoice and quote management system.",
      link: "https://github.com/example-user/inflow",
    },
    {
      name: "Share-A-Ride",
      type: "Bootcamp Project",
      techStack: ["JavaScript", "Web Application"],
      description: "A community ride-sharing app where drivers create ride offers and passengers book available seats.",
      link: "https://github.com/example-user/share-a-ride",
    },
    {
      name: "Memory Match Challenge",
      type: "Bootcamp Project",
      techStack: ["JavaScript", "Game"],
      description: "A memory game built around matching cards.",
      link: "https://github.com/example-user/memory-match-challenge",
    },
  ],
  education: [
    { qualification: "Bachelor of Science in Computer Science", institution: "American University of Bahrain", location: "Riffa, Bahrain", period: "Expected June 2027" },
    { qualification: "Software Engineer Immersive Bootcamp", institution: "General Assembly Immersive", location: "Manama, Bahrain", period: "December 2025" },
    { qualification: "American High School Diploma", institution: "Modern Knowledge Schools", location: "Manama, Bahrain", period: "May 2024" },
    { qualification: "International Baccalaureate Diploma Programme", institution: "Modern Knowledge Schools", location: "Manama, Bahrain", period: "May 2024" },
  ],
  community: [
    "Stanford University Code in Place - Active Section Leader, mentoring beginner learners in computer science fundamentals and leading weekly sessions for 10-15 participants.",
    "Academic Excellence Association - Active Member, collaborating on academic workshops, peer mentoring, and study groups.",
  ],
  awards: [
    "Injaz 2023 Young Entrepreneur Competition - High School Winner, Product of the Year (June 2023).",
    "Injaz 2023 Young Entrepreneur Competition - Winner, Excellence in Technology (June 2023).",
  ],
};

// Reference to the main app container
const app = document.getElementById("app");

function renderHome() {
  app.innerHTML = `
    <section class="section hero">
      <p class="eyebrow">Software Engineer · City, Country</p>
      <h1>Hi, I'm <span class="highlight">${profileData.name}</span></h1>
      <h2>${profileData.title}</h2>
      <p class="hero-copy">${profileData.summary}</p>
      <div class="hero-meta"><span><strong>Based in</strong> ${profileData.location}</span><span><strong>Focus</strong> Full-stack development</span></div>
      <div class="actions"><a class="button-link" href="#projects">Explore projects</a><a class="button-link secondary" href="#contact">Get in touch</a></div>
    </section>
    <section class="section card-grid">
      <article class="card"><p class="eyebrow">Current studies</p><h3>Computer Science</h3><p>American University of Bahrain · Expected June 2027</p></article>
      <article class="card"><p class="eyebrow">Recent experience</p><h3>Bapco Upstream</h3><p>Software development internship · Summer 2025</p></article>
    </section>`;
}

function renderAbout() {
  app.innerHTML = `
    <section class="section">
      <div class="section-heading"><p class="eyebrow">Profile</p><h1>About Me</h1><p>${profileData.summary}</p></div>
      <h2>Core Skills</h2><div>${profileData.skills.map(skill => `<span class="tag">${skill}</span>`).join("")}</div>
      <h2>Community Engagement</h2><div class="card-grid">${profileData.community.map(item => `<article class="card"><p>${item}</p></article>`).join("")}</div>
      <h2>Awards</h2><ul>${profileData.awards.map(item => `<li>${item}</li>`).join("")}</ul>
    </section>`;
}

function renderExperience() {
  app.innerHTML = `
    <section class="section">
      <div class="section-heading"><p class="eyebrow">Career</p><h1>Experience</h1><p>Professional and software engineering experience.</p></div>
      <div class="card-grid">${profileData.experience.map(exp => `
        <article class="card"><h3>${exp.role}</h3><p class="subheading">${exp.company} · ${exp.location}</p><p><em>${exp.period}</em></p>
          <ul>${exp.description.map(line => `<li>${line}</li>`).join("")}</ul>
        </article>`).join("")}</div>
    </section>`;
}

function renderProjects() {
  app.innerHTML = `
    <section class="section">
      <div class="section-heading"><p class="eyebrow">Selected work</p><h1>Projects</h1><p>Academic and bootcamp projects from my software engineering training.</p></div>
      <div class="card-grid">${profileData.projects.map(proj => `
        <article class="card"><p class="eyebrow">${proj.type}</p><h3>${proj.name}</h3><p>${proj.description}</p>
          <div>${proj.techStack.map(tag => `<span class="tag">${tag}</span>`).join("")}</div>
          <p><a class="text-link" href="${proj.link}" target="_blank" rel="noopener noreferrer">Project repository (placeholder) ↗</a></p>
        </article>`).join("")}</div>
    </section>`;
}

function renderEducation() {
  app.innerHTML = `
    <section class="section">
      <div class="section-heading"><p class="eyebrow">Learning</p><h1>Education</h1></div>
      <div class="card-grid">${profileData.education.map(item => `
        <article class="card"><h3>${item.qualification}</h3><p class="subheading">${item.institution}</p><p>${item.location}</p><p><em>${item.period}</em></p></article>`).join("")}</div>
    </section>`;
}

function renderContact() {
  app.innerHTML = `
    <section class="section">
      <div class="section-heading"><p class="eyebrow">Say hello</p><h1>Contact Me</h1><p>Use the demo form below. Contact details and social links shown here are placeholders.</p></div>
      <p><strong>Email:</strong> <a class="text-link" href="mailto:${profileData.email}">${profileData.email}</a></p>
      <p><strong>LinkedIn:</strong> <a class="text-link" href="${profileData.linkedin}" target="_blank" rel="noopener noreferrer">Placeholder profile</a></p>
      <p><strong>GitHub:</strong> <a class="text-link" href="${profileData.github}" target="_blank" rel="noopener noreferrer">Placeholder profile</a></p>
      <form class="contact-form" onsubmit="handleContactSubmit(event)">
        <label for="name">Name</label><input id="name" name="name" autocomplete="name" required />
        <label for="email">Email</label><input id="email" name="email" type="email" autocomplete="email" required />
        <label for="message">Message</label><textarea id="message" name="message" rows="4" required></textarea>
        <button type="submit">Send</button>
        <p class="form-note">Demo form only: submitting displays a confirmation and does not send or store a message.</p>
      </form>
    </section>`;
}

// Demo-only contact form handler
function handleContactSubmit(event) {
  event.preventDefault();
  alert("Thank you! This is a demo form. In a real app, this would send an email.");
  event.target.reset();
}

// Hash router: render a view without reloading the page.
function router() {
  const hash = window.location.hash || "#home";
  const routes = {
    "#home": renderHome,
    "#about": renderAbout,
    "#experience": renderExperience,
    "#projects": renderProjects,
    "#education": renderEducation,
    "#contact": renderContact,
  };
  (routes[hash] || renderHome)();
  document.querySelectorAll(".nav-link").forEach(link => {
    if (link.getAttribute("href") === hash) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", router);
window.addEventListener("DOMContentLoaded", () => {
  document.getElementById("year").textContent = new Date().getFullYear();
  router();
});
