// selecting popup box popup overlay button
var popupoverlay = document.querySelector(".popup-overlay")
var popupbox = document.querySelector("popup-box")
var addpopupbutton = document.getElementById("add-popup-button")
addpopupbutton.addEventlistener("click",function(){
    popupoverlay.style.display = "block"
    popupbox.style.display = "block"
})
// var cancel button
var cnacelbutton = document.getElementById("cancel-popup")
cancelpopup.addEventlistener("click", function(event){
    event.preventDefault()
    popupoverlay.style.display = "none"
popupbox.style.display = "none"
})
// select book container, add-book, book-title-input,book-Author-input,Book Description-input
var container = document.querySelector(".container")
var addbook = document.getElementById("add-book")
var booktitleinput = document.getElementById("book-title-input")
var bookAuthorinput = document.getElementById("book-Author-input")
var BookDescriptioninput = document.getElementById("Book Description-input")
addbook.addEventListener("click", function(event){
    event.preventDefault()
    var div = document.createElement("div")
    div.setAttribute("class","book-container")
    div.innerHTML = <h1>${booktitleinput.vale}</h2>
    <h5>${bookAuthorinput.vale}</h5>
    <p>${BookDescriptioninput.value}</p>
    container.append(div)
    popupoverlay.this.style.display = "none"
    popupbox.style.display="none"
})

function deletebook(event)
{
 event.target.parentElement.remove()
 <button onclick="deletebook(event)">Delete</button>
}