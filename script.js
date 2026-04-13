console.log("Script Started");

function processForm(event) {
    console.log("click");
    event.preventDefault(); //prevent the form from reloading the 
    
    //Get name input element 
    let fNameInput = document.getElementById("name");
    let firstName = fNameInput.value;
    console.log(firstName);
}