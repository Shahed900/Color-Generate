const colorCode = document.getElementById("colorCode")
const page = document.getElementById("page")
const generator = document.getElementById("generator")
const rgbCode = document.getElementById("rgbCode")
const copyButton = document.getElementById("copy")



// current Color

let currentColor = null


// Random Number 

function randomNumber() {
    return Math.floor(Math.random() * 256)
}


// Generate Color

function generatorColor(){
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

//  Rgb to Hex

function rgbToHex(red,green,blue) {
    const hexRed = red.toString(16).padStart(2, 0)
    const hexGreen = green.toString(16).padStart(2, 0)
    const hexBlue = blue.toString(16).padStart(2, 0)

    return `#${hexRed}${hexGreen}${hexBlue}`
}

// Update Background 

function updateBackground(color) {
    page.style.backgroundColor = color
}

// Update Color code

function updateColor(color) {
    colorCode.textContent = color
}

// Update Rgb Code

function updateRgbCode(color) {
    rgbCode.textContent = color
}

//  Button Event 

generator.addEventListener("click", function() {
    const color = generatorColor()
     updateBackground(color.hex)
     updateColor(color.hex)
     updateRgbCode(color.rgb)

})





