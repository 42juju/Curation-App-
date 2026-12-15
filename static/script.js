
//creating a fucntion that handles the user input 
function Player() {

    //Retrieves information from the form and creating variables to store inptu
    const username = document.getElementById("uname").value;
    const classS = document.getElementById("classS").value;

    //Validation test 
    if (username === "" || classS === "") {
        alert("Please input the values! ");
        return;
    }
    
    alert(`Welcome to the game ${username}! Lets curate!`)

    //using the confirm function to reprompt the user to move on 
    if (confirm("Do you want to continue to the game?")) {
         window.location.href = "collection.html";

    } else {
        alert("You have chosen to stay on the current page.");
    }

}



//creating function to handle clickable image 
function InstrAlert(){
    alert("Click 2 of the 3 artifacts to preserve. Scroll down to read why they should be chosen. click 'Next' when you're done")
}

//setting up my click events for collection.html


//creating a global variable so i can update my artifact count 
let selectedArtwork = new Set(); //creating an array that doesn't accept duplicate indexes
let amount = 2;
let fileCheck = false; 
//assigning key values 
const art1 = document.getElementById("art1");
const art2 = document.getElementById("art2");
const art3 = document.getElementById("art3");

// this checks for activation 
if (art1) {
    art1.addEventListener("click", SaveChoice);
}

if (art2) {
    art2.addEventListener("click", SaveChoice);
}

if (art3) {
    art3.addEventListener("click", SaveChoice);
}
function SaveChoice(event){
    let artwork = event.target.id;
    if (amount === 0){
        alert(`You've saved the limit of artifacts!`)
    }
    else{
        if (selectedArtwork.has(artwork)) { //only allowing unique clicks
        alert("You have already saved this artwork!");
    
        }else{

            if(event.target.id === "art1"){
                selectedArtwork.add("art1");
                alert(`You selected the Mona Lisa! You currently have saved ${selectedArtwork.size} artifacts. You can save ${amount - 1} more.`);
                amount = (amount - 1);
            } else if (event.target.id === "art2") {
                selectedArtwork.add("art2");
                alert(`You selected the Baseball Grip! You currently have saved ${selectedArtwork.size} artifacts. You can save ${amount - 1} more.`);
                amount = (amount - 1);

            } else if (event.target.id === "art3") {
                selectedArtwork.add("art3");
                alert(`You selected The Eifle Tower! You currently have saved ${selectedArtwork.size} artifacts. You can save ${amount - 1} more.`);
                amount = (amount - 1);
            
            }
            //creating a pathway to allow global values to be referenced by my html 
            document.getElementById("artworkDisplay").textContent =
                [...selectedArtwork].join(", ");
        }
    }
 }

// This is the prompt to go to the checksum page
function filecheck() {

    if (selectedArtwork.size < 2) {
        alert("Please choose 2 artifacts to save before you continue.");
    } else {

        // Saving the selected artwork before changing pages
        sessionStorage.setItem(
            "selectedArtwork",
            JSON.stringify([...selectedArtwork])
        );

        window.location.href = "checksum.html";
    }
}


// Retrieving selected artwork on checksum.html
if (window.location.pathname.includes("checksum.html")) {

    const savedArtwork = JSON.parse(
        sessionStorage.getItem("selectedArtwork") || "[]"
    );

    // Converting artwork IDs into their actual names
    const artworkNames = {
        art1: ["Mona Lisa", ' Checksum: 72HF9', ' Size: 21Mbs'],
        art2: ["Baseball Grip", ' Checksum: PS76S', ' Size: 23Mbs'],
        art3: ["The Scream", ' Checksum: 8BV31', ' Size: 27Mbs']
    };
       // Creating reference about checksums
    const Ochecksums ={
        art1: ['72HF9'],
        art2: ['PS76S'],
        art3: ['8BV31']
    };
     console.log(savedArtwork); // ADD IT HERE
    // Displaying selected artwork on checksum.html
    const artworkDisplay = document.getElementById("artworkDisplay");

    if (artworkDisplay) {
        artworkDisplay.innerHTML = savedArtwork
            .map(id => artworkNames[id])
            .join("<br>");
    }

    //assigning id values to the drop down menu 
    const artworkDropdown = document.getElementById("tier");
    const checkdropdown = document.getElementById("check");
    //if value 
    if (artworkDropdown) {
        savedArtwork.forEach(id => {
            const option = document.createElement("option");

            option.value = id;

            option.textContent =
                `${artworkNames[id][0]} | ${artworkNames[id][1]} | ${artworkNames[id][2]}`;

            artworkDropdown.appendChild(option);
        });
     if (checkdropdown) {
        savedArtwork.forEach(id => {
            const checkoption = document.createElement("option");

            checkoption.value = id;
            checkoption.textContent = `${Ochecksums[id]}`;

            checkoption.textContent =
                `${Ochecksums[id]}`;

            checkdropdown.appendChild(checkoption);
        });
}
}
}
function checksum() {
    
    // Getting the dropdown values
    const filename = document.getElementById('tier').value; //retrieves Selected artifact ID, e.g. art1
    const checksum = document.getElementById('check').value;// receives Checksum selected by the user
    console.log(filename)
    console.log(checksum)
    // Original checksums
    const Ochecksums = {
        art1: ['72HF9'],
        art2: ['PS76S'],
        art3: ['8BV31']
    };
    const Nchecksums ={
        art1: ['72HF9'],
        art2: ['M739S'],
        art3: ['8Bv00']
    };

    // Validation
    if (filename === "" || checksum === "") {
        alert("Please select an artifact and checksum!");
        fileCheck = false;
        return;
    }else{
        fileCheck = true;
    }

    // Retrieving the original checksum for the selected artifact
    const originalChecksum = Ochecksums[filename][0]; //Original checksum associated with the selected artifact, e.g. 72HF9
    //console.log(Ochecksums[checksum][0]) to help to figure out values 


     const fiveDigitNumber = Math.floor(10000 + Math.random() * 90000);
    if(filename === 'art3'){
        alert(`This file has been modified the new checksum is ${fiveDigitNumber}`)
    }else{
        // Comparing checksums
        if (Ochecksums[checksum][0] === originalChecksum) {
        alert("Files are the same!");
    }   else {
        alert("File has been modified!");
}
}
   
}

function display(){


    console.log("Display function is running!");

    if (fileCheck === false) {
        alert("Please check your files before you go on.");
    } else {

        // Retrieve the artwork already saved from collection.html
        const savedArtwork = JSON.parse(
            sessionStorage.getItem("selectedArtwork") || "[]"
        );

        // Save the artwork again
        sessionStorage.setItem(
            "selectedArtwork",
            JSON.stringify(savedArtwork)
        );

        console.log("Storage:", sessionStorage.getItem("selectedArtwork"));
        console.log("Hello");

        window.location.href = "display.html";
        if(selectedArtwork[0]==='art1'){
            document.getElementById("artworkDisplay").textContent = username;
        }
    }
}
//Saving choosen from saved artwork to the display page

// Saving chosen artwork to the display page
if (window.location.pathname.includes("display.html")) {

    console.log("I am now on the display page!");

    // Creating variables for image sources
    const Towerphoto = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3I55mTNhPOwVoLJZ1AwIUxr51pl7ZClza3zGBFCSR2Q&s=10';

    const baseballPhoto = 'https://i.pinimg.com/236x/4a/fc/1f/4afc1fb182c1e1fee03e8d211f919bac.jpg';

    const monaPhoto = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Mona_Lisa%2C_by_Leonardo_da_Vinci%2C_from_C2RMF_retouched.jpg/330px-Mona_Lisa%2C_by_Leonardo_da_Vinci%2C_from_C2RMF_retouched.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail';

    const savedArtwork = JSON.parse(
        sessionStorage.getItem("selectedArtwork") || "[]"
    );

    const artworkDisplay = document.getElementById("artworkDisplay");

    if (savedArtwork.includes("art1")) {
        artworkDisplay.innerHTML += `
        <div class="artwork">
            <div class ="datatext">
                <img src="${monaPhoto}" alt="Mona Lisa">
                
                <h2> Mona Lisa</h2> 

                <h3>Description</h3>
                <p>
                    A Renaissance portrait painted by leornardo de Vinci,
                    recognized for its artistic techniques and historical significance.
                </p>

                <h3>Storage</h3>
                <p>
                    Original digital image stored in JPEG format.
                    Recommended archival preservation in TIFF format.
                </p>
            </div>
        </div>
    `;

    }

    if (savedArtwork.includes("art2")) {
        artworkDisplay.innerHTML += `
            <div class="artwork">
                <div class ="datatext">
                    <img src="${baseballPhoto}" alt="Baseball Grip">

                    <h2>Baseball Grip</h2>

                    <h3> Description </h3>
                    <p>
                        A visual representation of a baseball pitching technique.
                        This artifact documents the fundamentals of athletic
                        performance, sports culture, and player development.
                    </p>

                    <h3> Storage Information </h3>
                    <p>
                        Original digital image stored in JPEG format.
                        A high-resolution archival copy
                    </p>
                </div>
            </div>

         `;         
    }

    if (savedArtwork.includes("art3")) {
        artworkDisplay.innerHTML += `
            <div class="artwork">
                <div class ="datatext">
                    <img src="${Towerphoto}" alt="Eiffel Tower">

                    <h2> Eiffle tower </h2> 

                    <h3>Description</h3>
                    <p>
                        An iconic architectural landmark completed in 1889.
                        The Eiffle Tower represents engineering innovation,
                        architectural development, and french cultural heritage.
                    </p>

                    <h3>Storage Information</h3>
                    <p>
                        Original digital image stored in JPEG format.
                        Recommended archival preservation in TIFF format
                        for long-term image retention.
                    </p>
                </div>
            </div>
                 
                   
                 `;
    }
}
