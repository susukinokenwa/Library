
const myLibrary = [];

function Book(id, title, author, numPages){
    this.title = title;
    this.author = author;
    this.pages = numPages;
    this.id = id;
    this.info = function(){
        return `${title} by ${author}, ${numPages} pages`;
    }
}

function addBookToLibrary(title, author, numpages){
    let id = crypto.randomUUID();
    const book = new Book(id, title, author, numpages);
    myLibrary.push(book);
}



function addRowToTable(bookid, booktitle, bookauthor,numpages){
    const tbody = document.querySelector(".tBody");
    const row = document.createElement("tr");
    const title = document.createElement("td");
    const author = document.createElement("td");
    const pages = document.createElement("td");
    const id = document.createElement("td");

    title.textContent = booktitle;
    author.textContent = bookauthor;
    id.textContent = bookid;
    pages.textContent = numpages;

    row.appendChild(id);
    row.appendChild(title);
    row.appendChild(author);
    row.appendChild(pages);
    tbody.appendChild(row);
    
}

const addbutton = document.querySelector(".addBtn");
addbutton.addEventListener("click", function(e){
    e.preventDefault();

    const title = document.querySelector("#title").textContent;
    addRowToTable(222, title, 333, 333);

});

