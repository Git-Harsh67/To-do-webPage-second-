const subBtn = document.getElementsByClassName("btn")[0]
const title = document.getElementsByClassName("form-control")[0]
const author = document.getElementsByClassName("form-control")[1]
const ISBN_ = document.getElementsByClassName("form-control")[2]
const tableData = document.querySelector("#tBody")
const delBtn = document.querySelectorAll(".delete")

// console.log(delBtn.target);

let num = 1
function createRow() {
    let newRow = document.createElement("tr")
    newRow.className = `Row row${num}`

    newRow.innerHTML =
        `<td class="srNumber">${num}</td>
    <td>${title.value}</td>
    <td>${author.value}</td>
    <td>${ISBN_.value}</td>
    <td><button class="delete btn btn-outline-danger">X</button></td>
  `
    tableData.appendChild(newRow);

    num++;

}

function resetValue() {
    title.value = ""
    author.value = ""
    ISBN_.value = ""
}

function addToStorage(book) {
    // console.log(book);
    let newBook

    if (localStorage.getItem("book") === null) {
        newBook = []
    }
    else {
        newBook = JSON.parse(localStorage.getItem("book"))
    }
    newBook.push(book)
    localStorage.setItem("book", JSON.stringify(newBook))
}

subBtn.addEventListener("click", function (e) {
    e.preventDefault()

    let TitleText = title.value
    let AuthorText = author.value
    let ISBN_Text = ISBN_.value
    let book = [TitleText, AuthorText, ISBN_Text]
    // console.log(book);

    createRow();
    resetValue();
    addToStorage(book);
    
})

let localStorageValue = localStorage.getItem("book")
let value = JSON.parse(localStorageValue)

    for (let i = 0; i < value.length; i++) {
    
    let newRow = document.createElement("tr")
    newRow.className = `Row row${num}`
    
    newRow.innerHTML =
    `<td class="srNumber">${num}</td>
    <td>${value[i][0]}</td>
    <td>${value[i][1]}</td>
    <td>${value[i][2]}</td>
    <td><button class="delete btn btn-outline-danger">X</button></td>
    `
    tableData.appendChild(newRow);
    
    num++;
    
}
tableData.addEventListener("click", function(e) {
   
    if (e.target.classList.contains("delete")){
        e.target.parentElement.classList.contains("Row").remove()
    }

    // console.log(e.target);
    
})





// delBtn.addEventListener("click", function (e) {
//     if (e.target.classList.contains("delete")) {
//         e.target.parentElement.parentElement.remove()
//     }
// })


// let localStorageValue = localStorage.getItem("book")
// let value = JSON.parse(localStorageValue)
// console.log(value.length);



// console.log(TitleText, AuthorText, ISBN_Text);

// console.log(value[0], value[1]);










