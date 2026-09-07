
const myLibrary = [];

// function Book(id, title, author, numPages, isRead){
//     this.title = title;
//     this.author = author;
//     this.pages = numPages;
//     this.id = id;
//     this.read = isRead;
//     this.info = function(){
//         return `${title} by ${author}, ${numPages} pages`;
//     }
// }

//
class Book{
    constructor(id, title, author, numPages, isRead){
        this.id = id;
        this.title = title;
        this.author = author;
        this.pages = numPages;
        this.read = isRead;
        
    }
}

function addBookToLibrary(title, author, numpages, isRead){
    let id = crypto.randomUUID();
    const book = new Book(id, title, author, numpages, isRead);
    myLibrary.push(book);
}



function addRowToTable(bookid, booktitle, bookauthor,numpages, isRead){
    const tbody = document.querySelector(".tBody");
    const row = document.createElement("tr");
    const title = document.createElement("td");
    const author = document.createElement("td");
    const pages = document.createElement("td");
    const id = document.createElement("td");
    const remove = document.createElement("td");
    const btn = document.createElement("button");
    btn.textContent = "Remove";
    btn.dataset.id = bookid;

    const read = document.createElement("td");
    const readBtn = document.createElement("button");

    btn.addEventListener("click", ()=>{
        let i = findBook(btn.dataset.id);
        myLibrary.splice(i,1);
        printTable(myLibrary);
    });
    readBtn.dataset.id = bookid;
    readBtn.classList.add("addBtn");
    
    if(isRead) readBtn.textContent = "Read";
    else readBtn.textContent = "Unread";
    updateReadStatus(readBtn);
    read.appendChild(readBtn);

    btn.classList.add("addBtn");
    remove.appendChild(btn);


    title.textContent = booktitle;
    author.textContent = bookauthor;
    id.textContent = bookid;
    pages.textContent = numpages;

    row.appendChild(id);
    row.appendChild(title);
    row.appendChild(author);
    row.appendChild(pages);
    row.appendChild(read);
    row.appendChild(remove);
    tbody.appendChild(row);
    
}

function findBook(id){
    const index = myLibrary.findIndex((book) => book.id == id);
    return index;
}

function updateReadStatus(btn){
    btn.addEventListener("click", ()=>{
        let i = findBook(btn.dataset.id);
        if(btn.textContent == "Unread"){
            btn.textContent = "Read";
            myLibrary[i].read = true;
        }else{
            btn.textContent = "Unread";
            myLibrary[i].read = false;
        }
    });
}

// const addbutton = document.querySelector(".addBtn");
// addbutton.addEventListener("click", function(e){
//     e.preventDefault();

//     const title = document.querySelector("#title").value;
//     const author = document.querySelector("#author").value;
//     const pages = document.querySelector("#pages").value;
//     addBookToLibrary(title,author,pages);
//     printTable(myLibrary);

// });

const form = document.querySelector(".myform"); // your form
form.addEventListener("submit", function(e){
    e.preventDefault(); // now this just stops the page reload, AFTER validation already passed

    const title = document.querySelector("#title").value;
    const author = document.querySelector("#author").value;
    const pages = document.querySelector("#pages").value;
    const isRead = document.querySelector("#read").checked;
    addBookToLibrary(title, author, pages, isRead);
    printTable(myLibrary);
});


function printTable(library){
    clearTable();
    library.forEach((books) =>{
        addRowToTable(books.id, books.title, books.author, books.pages, books.read);
    });
}

function clearTable(){
    const table = document.querySelector(".tBody");
    table.innerHTML = "";
}


