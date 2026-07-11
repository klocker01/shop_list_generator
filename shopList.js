const form = document.getElementById("myForm");
const input = document.getElementById("item");

function addItem(input){
    const list = document.querySelector(".list");
    const oneElement = document.createElement("div")
    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.onclick = function () {
        oneElement.remove();
    };
    let new_li = document.createElement("li");
    new_li.innerText = input;
    oneElement.appendChild(new_li);
    oneElement.appendChild(deleteBtn);

    list.appendChild(oneElement);
}

form.addEventListener('submit', function(event){
    event.preventDefault();
    const inputValue = input.value;
    addItem(inputValue);
});