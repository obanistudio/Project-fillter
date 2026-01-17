function changeParagraphText() {
    const paragraph = document.getElementById("text-paragraph");
    paragraph.textContent = "The text has been changed!";
}


function addListItem() {
    const list = document.getElementById("dynamic-list");
    const newItem = document.createElement("li");
    newItem.textContent = "A new item";
    list.appendChild(newItem);
}


document.getElementById("myForm").addEventListener("submit", function(event) {
    event.preventDefault(); 
    console.log("Form submitted using JavaScript, page did not reload."); 
});

const h1 = document.querySelector(".change");
h1.addEventListener("mouseover", function (){
    h1.style.backgroundColor = "blue"
    h1.style.color = "white"
})


