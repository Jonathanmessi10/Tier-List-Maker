// All variables are declared here

const tierInput = document.getElementById("tier");
const submitBtn = document.getElementById("submit");
const imageForm = document.getElementById("image-form");
const imageItem = document.getElementById("image-item");
const tierList = document.querySelectorAll(".tier-list")
const itemContainers = document.getElementsByClassName("item-container");
let currentDraggedItem;

// Sequential colors for headings
const tierColors = ["#ff7f7f", "#ffbf7f", "#ffdf7f", "#ffff7f", "#bfff7f", "#7fff7f", "#7fffff", "#7fbfff"];
let colorIndex = 0;

// Setup drag for existing image containers
for (const itemContainer of itemContainers) {
    setUpItemContainersForDrag(itemContainer);
}

// Setup drop zones for existing tiers
tierList.forEach(setUpDropZoneInTierList);

imageForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const imageUrl = imageItem.value;
    if (imageItem.value == "") {
        alert("Please Enter an image URL");
        return;
    }

    createImageList(imageUrl);
    imageItem.value = "";



});


submitBtn.addEventListener("click", (event) => {
    event.preventDefault(); // stops the default behaviour of the event
    if (tierInput.value == "") {
        alert("Please Enter a Tier Name");
        return;
    }
    createTierList(tierInput.value);
    tierInput.value = "";

});

// Create a new tier list
function createTierList(tierListName) {
    const newTierList = document.createElement("div");
    newTierList.classList.add("tier-list");

    const headingContainer = document.createElement("div");
    headingContainer.classList.add("heading-container")

    const heading = document.createElement("h1");
    heading.classList.add("heading");
    heading.textContent = tierListName;

    const color = tierColors[colorIndex];
    heading.style.backgroundColor = color;

    colorIndex += 1;

    const newtierListItems = document.createElement("div");
    newtierListItems.classList.add("tier-list-items");

    headingContainer.appendChild(heading);

    newTierList.appendChild(headingContainer);
    newTierList.appendChild(newtierListItems);

    const TierListSection = document.getElementById("tier-list-section");
    TierListSection.appendChild(newTierList);

    // Setup drop zone for this new tier
    setUpDropZoneInTierList(newTierList);

}



// Create new draggable image
function createImageList(imageUrl) {
    const nonTierSection = document.getElementById("non-tier-section");

    const itemContainer = document.createElement("div");
    itemContainer.setAttribute("draggable", "true");
    itemContainer.classList.add("item-container");
    setUpItemContainersForDrag(itemContainer);
    const image = document.createElement("img");
    image.src = imageUrl;

    itemContainer.appendChild(image);

    nonTierSection.appendChild(itemContainer);


}

// Make an image draggable
function setUpItemContainersForDrag(itemContainer) {
    itemContainer.addEventListener("dragstart", (event) => {
        currentDraggedItem = event.currentTarget;
    });
 
    itemContainer.addEventListener("dblclick", (event) => {
        const parentNode = event.target.parentNode;
        const nonTierSection = document.getElementById("non-tier-section");
        nonTierSection.appendChild(parentNode);
    })

}

// Make a tier list droppable
function setUpDropZoneInTierList(newTierList) {
    newTierList.addEventListener("drop", (event) => {
        event.preventDefault();

    });

    newTierList.addEventListener("dragover", function (event) {
        event.preventDefault();
        if (this !== currentDraggedItem.parentNode) {
            this.appendChild(currentDraggedItem);
        }
    });

}