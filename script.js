let filters = {
    brightness: {
        value: 100,
        unit: "%",
        min: 0,
        max: 200,
    },
    contrast: {
        value: 100,
        unit: "%",
        min: 0,
        max: 200,
    },
    saturation: {
        value: 100,
        unit: "%",
        min: 0,
        max: 200,
    },
    hueRotate: {
        value: 0,
        unit: "deg",
        min: -360,
        max: 360,
    },
    blur: {
        value: 0,
        unit: "px",
        min: 0,
        max: 15,
    },
    grayScale: {
        value: 0,
        unit: "%",
        min: 0,
        max: 100
    },
    sepia: {
        value: 0,
        unit: "%",
        min: 0,
        max: 100
    },
    opacity: {
        value: 100,
        unit: "%",
        min: 0,
        max: 100
    },
    invert: {
        value: 0,
        unit: "%",
        min: 0,
        max: 100
    }
}

const presets = {

    drama: {
        brightness: 90,
        contrast: 150,
        saturation: 120,
        hueRotate: 0,
        blur: 0,
        grayScale: 10,
        sepia: 20,
        opacity: 100,
        invert: 0
    },

    vintage: {
        brightness: 108, 
        contrast: 75,      
        saturation: 65,   
        hueRotate: -15,    
        blur: 0.5,         
        grayScale: 20,     
        sepia: 55,         
        opacity: 95,       
        invert: 0
    },

    oldSchool: {
        brightness: 100,
        contrast: 90,
        saturation: 60,
        hueRotate: 0,
        blur: 0,
        grayScale: 25,
        sepia: 80,
        opacity: 100,
        invert: 0
    },

    summerPop: {
        brightness: 110,
        contrast: 110,
        saturation: 150,
        hueRotate: 10,
        blur: 0,
        grayScale: 0,
        sepia: 10,
        opacity: 100,
        invert: 0
    },

    darkMode: {
        brightness: 70,
        contrast: 130,
        saturation: 80,
        hueRotate: 0,
        blur: 0,
        grayScale: 20,
        sepia: 10,
        opacity: 100,
        invert: 0
    },

    coolBlue: {
        brightness: 100,
        contrast: 105,
        saturation: 90,
        hueRotate: 180,
        blur: 0,
        grayScale: 5,
        sepia: 0,
        opacity: 100,
        invert: 0
    },

    minimalBW: {
        brightness: 105,
        contrast: 120,
        saturation: 0,
        hueRotate: 0,
        blur: 0,
        grayScale: 100,
        sepia: 0,
        opacity: 100,
        invert: 0
    },

    fadedFilm: {
        brightness: 105,
        contrast: 80,
        saturation: 75,
        hueRotate: -10,
        blur: 1,
        grayScale: 10,
        sepia: 40,
        opacity: 95,
        invert: 0
    },

    neonGlow: {
        brightness: 120,
        contrast: 160,
        saturation: 180,
        hueRotate: 45,
        blur: 0,
        grayScale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0
    }

};

const filtersContainer = document.querySelector(".filters");
const presetsContainer = document.querySelector(".presets");

const imageCanvas = document.getElementById("image-canvas");
const canvasCtx = imageCanvas.getContext("2d");

const imageInput = document.getElementById("image-input");

const resetButton = document.getElementById("reset-btn");
const downloadButton = document.getElementById("download-btn");

let file = null;
let imageData = null;

function createFilterElement(name, unit, value, min, max) {
    const div = document.createElement("div");
    div.classList.add("filter");

    const input = document.createElement("input");
    input.type = "range";
    input.name = name;
    input.value = value;
    input.min = min;
    input.max = max;

    const p = document.createElement("p");
    p.innerText = name;

    div.appendChild(p);
    div.appendChild(input);

    input.addEventListener("input", (e) => {
        filters[name].value = e.target.value;
        applyFilters();
    });

    return div;
}

function createFilters() {
    Object.keys(filters).forEach(key => {
        const filterElement = createFilterElement(key, filters[key].unit, filters[key].value, filters[key].min, filters[key].max);
        filtersContainer.appendChild(filterElement);
    })
}

createFilters();    


imageInput.addEventListener("change", (e) => { 
    
    file = e.target.files[0];
    const placeholder = document.querySelector(".placeholder");
    placeholder.style.display = "none";
    imageCanvas.style.display = "block";

    const img = new Image();
    img.src = URL.createObjectURL(file);

    img.onload = () => {
        imageData = img;   
        imageCanvas.width = img.width;
        imageCanvas.height = img.height;
        canvasCtx.drawImage(img, 0, 0)
    }
})

function applyFilters() {
    canvasCtx.clearRect(0, 0, imageCanvas.width, imageCanvas.height);

    canvasCtx.filter = `
    brightness(${filters.brightness.value}${filters.brightness.unit}) 
    contrast(${filters.contrast.value}${filters.contrast.unit}) 
    saturate(${filters.saturation.value}${filters.saturation.unit}) 
    hue-rotate(${filters.hueRotate.value}${filters.hueRotate.unit}) 
    blur(${filters.blur.value}${filters.blur.unit}) 
    grayscale(${filters.grayScale.value}${filters.grayScale.unit}) 
    sepia(${filters.sepia.value}${filters.sepia.unit}) 
    opacity(${filters.opacity.value}${filters.opacity.unit}) 
    invert(${filters.invert.value}${filters.invert.unit})
    `.trim();
    
    canvasCtx.drawImage(imageData, 0, 0);
}

resetButton.addEventListener("click", () => {
    filters = {
        brightness: {
            value: 100,
            unit: "%",
            min: 0,
            max: 200,
        },
        contrast: {
            value: 100,
            unit: "%",
            min: 0,
            max: 200,
        },
        saturation: {
            value: 100,
            unit: "%",
            min: 0,
            max: 200,
        },
        hueRotate: {
            value: 0,
            unit: "deg",
            min: -360,
            max: 360,
        },
        blur: {
            value: 0,
            unit: "px",
            min: 0,
            max: 15,
        },
        grayScale: {
            value: 0,
            unit: "%",
            min: 0,
            max: 100
        },
        sepia: {
            value: 0,
            unit: "%",
            min: 0,
            max: 100
        },
        opacity: {
            value: 100,
            unit: "%",
            min: 0,
            max: 100
        },
        invert: {
            value: 0,
            unit: "%",
            min: 0,
            max: 100
        }
    };
    applyFilters();

    filtersContainer.innerHTML = "";
    createFilters();
})

downloadButton.addEventListener("click", () => {
    const link = document.createElement("a");
    link.download = "edited-image.png";
    link.href = imageCanvas.toDataURL();
    link.click();
})

Object.keys(presets).forEach(presetName => {
    const presetButton = document.createElement("button");
    presetButton.classList.add("btn");
    presetButton.innerText = presetName;
    presetsContainer.appendChild(presetButton);

    presetButton.addEventListener("click", () => {
        const presetFilters = presets[presetName];
        Object.keys(presetFilters).forEach(filterName => {
            filters[filterName].value = presetFilters[filterName];
        });
        applyFilters()
        filtersContainer.innerHTML = "";
        createFilters();
    })
})