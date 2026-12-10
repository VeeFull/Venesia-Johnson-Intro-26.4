const body = document.body;
const footerElement = document.createElement("footer");
body.appendChild(footerElement);

const today = new Date();
const thisYear = today.getFullYear();

const footer = document.querySelector("footer");

const copyright = document.createElement("p");
copyright.innerHTML = `&copy; VenesiaJohnson ${thisYear}`;
footer.appendChild(copyright);

const skills =  ["JavaScript", "HTML", "CSS"];
const skillsSection = document.getElementById("skills");
const skillsList = skillsSection.querySelector("ul");
for (let i= 0; i<skills.length; i++) {
    const skill = document.createElement("li");
    skill.innerText = skills[i];
    skillsList.appendChild(skill);
}

fetch ("https://api.github.com/users/VeeFull/repos")
    .then((response) => {
        if (!response.ok) {
            throw new Error(` HTTP error! Status: ${response.status}`);
        }
        return response.json();
    })

    .then ((data) => {
        const repositories = data;
        console.log("fetched repositories:", repositories);

        const projectSection = document.getElementById("projects");
        const projectList = projectSection.querySelector("ul");

        for (let i = 0; i < repositories.length; i++) {
            const project = document.createElement("li");
            project.innerText = repositories[i].name;
            projectList.appendChild(project);
        }
    })

    .catch((error) => {
        console.error("Error fetching repositories:", error);

        const projectSection = document.getElementById("projects");

        if (projectSection) {
            const errorMessage = document.createElement("p");
            errorMessage.innerText = `unable to load projects: ${error.message}`;
            projectSection.appendChild(errorMessage);
        } 
    });