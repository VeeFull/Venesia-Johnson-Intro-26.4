const body = document.body;
const footerElement = document.createElement("footer");
body.appendChild(footerElement);
const thisYear = today.getFullYear();
const today = new Date();
const footer = document.querySelector("footer");
const copyright = document.createElement("p");
copyright.innerHTML = `\u00A9 VenesiaJohnson ${thisYear}`;
footer.appendChild(copyright);

const Skills =  ["JavaScript", "HTML", "CSS"];
const SkillsSection = document.getElementById("Skills");
const SkillsList = SkillsSection.querySelector("ul");
for (let i= 0; i<Skills.length; i++) {
    const Skill = document.createElement("Li");
    Skill.innerText = Skills[i];
    SkillsList.appendChild(Skill);
}
