function addToList(){
    let Inputs = document.getElementById("Todo")
    let ChoreField = document.createElement("li")
    ChoreField.appendChild(document.createTextNode(Inputs.value))
    document.querySelector("ul").appendChild(ChoreField)
}