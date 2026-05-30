const categories = {
    addOns: {
        images: [
            "images/cap.png",
            "images/lunettes-de-soleil-prada.png",
            "images/J14N-MINIHEART-GOLD-2_329e6519-e8ad-4598-9379-4e13327d74d0-removebg-preview.png",
            "images/braclet.png"
        ],
        index: 0,
        element: document.getElementById("addOns"),
        nextBtn: "0nextBtn",
        prevBtn: "0prevBtn",
    },
    tops: {
        images: [
            "images/Crop_Topmaron.png",
            "images/aestheticbowtiecroptopboogzelclothing.png",
            "images/cutebunnybleut-shirt.png",
            "images/bleucroptop.png",
            "images/bleut-shirt-.png",
            "images/whitet-shirt.png"
        ],
        index: 0,
        element: document.getElementById("tops"),
        nextBtn: "1nextBtn",
        prevBtn: "1prevBtn",
    },
    bottoms: {
        images: [
            "images/whiteskirt.png",
            "images/jeans.png",
            "images/pantalonnoir.png",
            "images/bleuskirt.png",
            "images/pantalonmaron.png",
        ],
        index: 0,
        element: document.getElementById("bottoms"),
        nextBtn: "2nextBtn",
        prevBtn: "2prevBtn",
    }
};

function setupButtons() {
    for (const cat in categories) {
        const category = categories[cat];
        document.getElementById(category.nextBtn).addEventListener("click", () => {
            category.index = (category.index + 1) % category.images.length;
            updateImage(category);
        });
        document.getElementById(category.prevBtn).addEventListener("click", () => {
            category.index = (category.index - 1 + category.images.length) % category.images.length;
            updateImage(category);
        });
    }
}

function randomize() {
    for (const cat in categories) {
        const category = categories[cat];
        category.index = Math.floor(Math.random() * category.images.length);
        updateImage(category);
    }
}

document.getElementById("random-btn").addEventListener("click", randomize);

function updateImage(category) {
    category.element.src = category.images[category.index];
}


for (const cat in categories) {
    updateImage(categories[cat]);
}

setupButtons();