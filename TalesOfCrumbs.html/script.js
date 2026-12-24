
/*Tales of crumbs js */
var popupoverlay = document.querySelector(".popupoverlay")
var popupbox = document.querySelector(".popup-box")
var popupbtn = document.getElementById("add-popup-button")
var cancelbtn = document.getElementById("cancel-order")
var container = document.querySelector(".container")
var addOrder = document.getElementById("add-order")
var yourorder = document.getElementById("cake-order-input")
var ondate = document.getElementById("cake-date-input")
var description = document.getElementById("cake-description-input")

popupbtn.addEventListener ("click",function(){
    popupoverlay.style.display = "block"
    popupbox.style.display = "block"

})

cancelbtn.addEventListener ("click",function(event){
    event.preventDefault()
     popupoverlay.style.display = "none"
    popupbox.style.display = "none"

})

addOrder.addEventListener ("click",function(event){
    event.preventDefault()
    var div = document.createElement("div")
    div.setAttribute("class","cake-container")
    div.innerHTML = `<h2>${yourorder.value}</h2>
            <h5>${ondate.value}</h5>
            <p>${description.value}</p>
            <button onclick="deleteItem(event)">Delete</button>`
    popupoverlay.style.display = "none"
    popupbox.style.display = "none"
    container.append(div)
})

function deleteItem(event) {
    event.target.parentElement.remove()
}