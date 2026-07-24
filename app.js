const colorCode = document.getElementById("colorCode")
const page = document.getElementById("page")
const generator = document.getElementById("generator")
const rgbCode = document.getElementById("rgbCode")
const copy = document.getElementById("copy")
const message = document.getElementById("message")
const historyContainer = document.getElementById("history")
const deleteHistory = document.getElementById("deleteHistory")

let color = null

// Random Number

function randomNumber() {
    return Math.floor(Math.random() * 256)
}

// Generate Color 

function generatorColor() {
    const red = randomNumber()
    const green = randomNumber()
    const blue = randomNumber()

    const rgb = `rgb(${red},${green},${blue})`
    const hex = rgbToHex(red,green,blue)

    return {
        red,
        green,
        blue,
        rgb,
        hex
    }
}

// update background color 

function updateBackground(color) {
    page.style.backgroundColor = color
}


// update color code

function updateColor(color) {
    colorCode.textContent = color
}

// Update rgb Color

function rgbColor(color) {
    rgbCode.textContent = color
}

//  Rgb to Hex 

function rgbToHex(red,green,blue) {
    const hexRed = red.toString(16).padStart(2, "0")
    const hexGreen = green.toString(16).padStart(2, "0")
    const hexBlue = blue.toString(16).padStart(2, "0")

    return `#${hexRed}${hexGreen}${hexBlue}`
}

// Copy Color

async function copyColor() {

    if(!color){
        message.textContent = "Generate color first"
        messageHide()
        return
    }

    try {
        await navigator.clipboard.writeText(
        color.hex
    )
         message.textContent = "Copy"
    } catch (error) {
        message.textContent = "Copy Failed"
    }

    

    messageHide()


}

// Apply Color 

function applyColor(color) {
     currentColor = color
     updateBackground(color.hex)
     updateColor(color.hex)
     
     

}

// hide message 

function messageHide() {
    setTimeout(function () {
        message.textContent = ""
    }, 2000)
}

// History Render

let colorHistory = [];
const colorMax = 5;




function renderHistory() {
    historyContainer.innerHTML = ""

    colorHistory.forEach(function (color){

        if (colorHistory.length > colorMax){
            colorHistory.shift()
        }

        saveHistory();

       const historyItem = document.createElement("div")
       historyItem.textContent = color.hex
       historyItem.style.backgroundColor = color.hex

       

        const deleteButton =
            document.createElement("button");

        deleteButton.textContent = "❌";

        deleteButton.addEventListener(
            "click",
            function (event) {

                event.stopPropagation();

                deleteColor(color);

            }
        );

        historyItem.appendChild(
            deleteButton
        );

       historyItem.addEventListener("click", function (){
        applyColor(color)
        
    })

       historyContainer.appendChild(
        historyItem
       )
       
    })


}

// Array Delete

function deleteColor(colorDelete){
    colorHistory = colorHistory.filter(function(color){
        return color !== colorDelete
    })

    saveHistory();
    renderHistory()

}

// save history

function saveHistory(){
    localStorage.setItem(
        "colorHistory",
        JSON.stringify(colorHistory)
    )
}



// Button Event

generator.addEventListener("click", function() {
     color = generatorColor()
     colorHistory.push(color)
    applyColor(color)
    rgbColor(color.rgb)
    renderHistory()
})

// Copy Button

copy.addEventListener("click", copyColor)

// History Button











