class Project {
  constructor(title, description, tech, url) {
    this.title = title;
    this.description = description;
    this.tech = tech;
    this.url = url;
  }
}

class Portfolio {
  constructor(projects, skills) {
    this.projects = projects;
    this.skills = skills;
  }

  renderProjects() {
    const container = document.getElementById('projects');
    this.projects.forEach(project => {
      const div = document.createElement('div');
      div.classList.add('project');
      div.innerHTML = `
        <h4>${project.title}</h4>
        <p>${project.description}</p>
        <small>Tech: ${project.tech.join(', ')}</small><br>
        <a href="${project.url}" target="_blank">View Project</a>
      `;
      container.appendChild(div);
    });
  }

  renderSkills() {
    const container = document.getElementById('skills');
    this.skills.forEach(skill => {
      const span = document.createElement('span');
      span.classList.add('chip');

      // Apply brand color
      span.style.color = skill.color;
      span.style.border = `1px solid ${skill.color}`;

      span.innerHTML = `<i class="${skill.icon}" style="color:${skill.color}"></i> ${skill.name}`;
      container.appendChild(span);
    });
  }
}

const projects = [
  new Project(
    "Game's Table System",
    "Java-based application applying OOP and modular design.",
    ['Java', 'OOP', 'Logs'],
    'https://github.com/NatsuCR/Animal-s-Game-Table'
  ),
  new Project(
    'Sales system for a bullring',
    'Community sales management system with database persistence and JPA.',
    ['Java', 'JPA', 'MySQL/PostgreSQL', 'Logs'],
    'https://github.com/NatsuCR/SistemaVentasRedondel'
  )
];

// Brand Colors Applied
const skills = [
  { name: 'Java', icon: 'fa-brands fa-java', color: '#f89820' },
  { name: 'Python', icon: 'fa-brands fa-python', color: '#3776AB' },
  { name: 'JavaScript', icon: 'fa-brands fa-square-js', color: '#F7DF1E' },
  { name: 'HTML', icon: 'fa-brands fa-html5', color: '#E34F26' },
  { name: 'CSS', icon: 'fa-brands fa-css3-alt', color: '#1572B6' },
  { name: 'MySQL', icon: 'fa-solid fa-database', color: '#4479A1' },
  { name: 'PostgreSQL', icon: 'fa-solid fa-database', color: '#336791' },
  { name: 'MongoDB', icon: 'fa-solid fa-leaf', color: '#47A248' },
  { name: 'JPA', icon: 'fa-solid fa-layer-group', color: '#6DB33F' },
  { name: 'Selenium', icon: 'fa-solid fa-robot', color: '#43B02A' },
  { name: 'Git', icon: 'fa-brands fa-git-alt', color: '#F05032' },
  { name: 'OOP', icon: 'fa-solid fa-cubes', color: '#9CA3AF' }
];

const portfolio = new Portfolio(projects, skills);
portfolio.renderProjects();
portfolio.renderSkills();

// ==============================
// Contact Form Logic (Mailto)
// ==============================

document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('.contact-form');

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const email = form.querySelector('input[type="email"]').value;
    const subject = form.querySelector('input[type="text"]').value;
    const message = form.querySelector('textarea').value;

    const params = {
      from_email: email,
      subject: subject,
      message: message
    };

    emailjs.send("service_z40q9rm", "template_wbjrw9b", params)
      .then(function () {
        alert("Message sent successfully!");
        form.reset();
      }, function (error) {
        alert("Error sending message");
        console.log(error);
      });
  });
});
