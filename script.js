const contacts = document.querySelectorAll(".contact");
const chatBox = document.getElementById("chatBox");
const chatName = document.getElementById("chatName");
const chatStatus = document.getElementById("chatStatus");
const sendBtn = document.getElementById("sendBtn");
const messageInput = document.getElementById("messageInput");
const typingIndicator = document.getElementById("typingIndicator");
const searchInput = document.getElementById("searchInput");

let currentUser = "Prince";

const chats = {

Prince:[
{
type:"received",
text:"Hello Ravi 👋",
time:"10:00 AM"
}
],

Suraj:[
{
type:"received",
text:"Project complete hua kya?",
time:"10:05 AM"
}
],

Prateek:[
{
type:"received",
text:"Kal college aa rahe ho?",
time:"10:10 AM"
}
],

Badal:[
{
type:"received",
text:"Assignment submit kar diya?",
time:"10:15 AM"
}
],

Shubham:[
{
type:"received",
text:"Lab kab hai?",
time:"10:20 AM"
}
],

"BCA Group":[
{
type:"received",
text:"Welcome to BCA Group 🎉",
time:"10:30 AM"
}
],

"Project Team":[
{
type:"received",
text:"Project discussion starts here.",
time:"10:40 AM"
}
]

};

function getCurrentTime(){

let now = new Date();

return now.toLocaleTimeString([],{
hour:'2-digit',
minute:'2-digit'
});

}

function loadChat(){

chatBox.innerHTML = "";

chatName.innerText = currentUser;

chats[currentUser].forEach(msg=>{

let div =
document.createElement("div");

div.classList.add("message");
div.classList.add(msg.type);

div.innerHTML = `
${msg.text}
<span class="time">${msg.time}</span>
`;

chatBox.appendChild(div);

});

chatBox.scrollTop =
chatBox.scrollHeight;

}

contacts.forEach(contact=>{

contact.addEventListener("click",()=>{

contacts.forEach(c=>{
c.classList.remove("active");
});

contact.classList.add("active");

currentUser =
contact.dataset.user;

if(
currentUser==="Prince" ||
currentUser==="Prateek" ||
currentUser==="Shubham"
){
chatStatus.innerText = "Online";
}
else{
chatStatus.innerText =
"Last seen recently";
}

loadChat();

});

});

function sendMessage(){

let message =
messageInput.value.trim();

if(message===""){
return;
}

chats[currentUser].push({

type:"sent",
text:message,
time:getCurrentTime()

});

messageInput.value="";

loadChat();

autoReply(message);

}

sendBtn.addEventListener(
"click",
sendMessage
);

messageInput.addEventListener(
"keypress",
function(e){

if(e.key==="Enter"){
sendMessage();
}

}
);

function autoReply(userMessage){

typingIndicator.innerText =
currentUser + " is typing...";

setTimeout(()=>{

let reply = "";

if(currentUser==="Prince"){

reply =
"Nice to hear from you Ravi.";

}

else if(currentUser==="Suraj"){

reply =
"Okay, I will check and tell you.";

}

else if(currentUser==="Prateek"){

reply =
"Let's discuss this tomorrow.";

}

else if(currentUser==="Badal"){

reply =
"Sounds good bro.";

}

else if(currentUser==="Shubham"){

reply =
"Sure, no problem.";

}

else if(currentUser==="BCA Group"){

reply =
"Message sent to all group members.";

}

else if(currentUser==="Project Team"){

reply =
"Project update noted.";

}

chats[currentUser].push({

type:"received",
text:reply,
time:getCurrentTime()

});

typingIndicator.innerText="";

loadChat();

},1500);

}

searchInput.addEventListener(
"keyup",
function(){

let value =
this.value.toLowerCase();

contacts.forEach(contact=>{

let name =
contact.dataset.user
.toLowerCase();

if(name.includes(value)){
contact.style.display="flex";
}
else{
contact.style.display="none";
}

});

}
);

loadChat();