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
const skillsSection = document.getElementById("skills");
const skillsList = skillsSection.querySelector("ul");
for (let i= 0; i<skills.length; i++) {
    const skill = document.createElement("li");
    skill.innerText = skills[i];
    skillsList.appendChild(skill);

    const messageForm = document.querySelector('form[name="leave_message"]');

    messageForm.addEventListener("submit", (event) =>{
        event.preventDefault();

        const usersName = event.target.usersName.value;
        const usersEmail = event.target.usersEmail.value;
        const usersMessage = event.target.usersMessage.value;

        console.log(usersName, usersEmail, usersMessage);

        messageForm.requestFullscreen();

    
        const messageSection = document.getElementById('messages');
        const messageList = message.querySelector('ul');

        const newMessage = document.createElement('li');
        newMessage.innerHTML =`<a href="mailto:${usersEmail}">${usersName}</a><span> wrote: ${usersMessage}</span>`;

        const removeButton = document.createElement('button');
        removeButton.innerText = 'remove';
        removeButton.type = 'button';

        removeButton.addEventListener('click', () => {
            const entry = removeButton.parentNode;
            entry.remove;

        });
        newMessage.appendChild(removeButton);
        messageList.appendChild(newMessage);

        messageForm.requestFullscreen();
    });

}