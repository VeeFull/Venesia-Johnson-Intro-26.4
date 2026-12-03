const body = document.body;
const footerElement = document.createElement("footer");
body.appendChild(footerElement);
const today = new Date();
const thisYear = today.getFullYear();
const footer = document.querySelector("footer");
const copyright = document.createElement("p");
copyright.innerHTML = `\u00A9 VenesiaJohnson ${thisYear}`;
footer.appendChild(copyright);

const skills =  ["JavaScript", "HTML", "CSS"];
const skillsSection = document.getElementByID("skills");
const skillsList = skillsSection.querySelector("ul");
for (let i= 0; i<skills.length; i++) {
    const skill = document.createElement("Li");
    skill.innerText = skills[i];
    skillsList.appendChild(skill);
}
