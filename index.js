const express = require('express');
const app = express();
const port = 3000;
const path = require("path");
const{v4 : uuidv4} = require("uuid");
const methodOverride = require("method-override");

app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));

app.set('view engine','ejs');
app.set('views',path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));


let books = [
    {
        id : uuidv4(),
        title: "The Great Gatsby",
       author: "F. Scott Fitzgerald",
    },
    {
        id:uuidv4(),
        title:"To Kill a Mockingbird",
       author: "Harper Lee",
    },
    {
        id: uuidv4(),
        title: "1984",
       author: "George Orwell",
    },
    {
        id: uuidv4(),
        title: "Pride and Prejudice",
       author:"Jane Austen",
    },
    {
        id: uuidv4(),
        title: "Brave New World",
        author: "Aldous Huxley",
    },
]

app.get("/books", (req,res) =>{
    

    res.render("index.ejs",{books});
})
app.get("/books/new",(re,res)=>{
    res.render("new.ejs");
})
app.post("/books",(req,res)=>{
    let{title, author} = req.body;
    let id = uuidv4();
    books.push({id, title, author});
      res.redirect("/books");
})
app.patch("/books/:id",(req,res)=>{
    let{id} = req.params;
    let newAuthor = req.body.author;
     let book = books.find((b) =>id ===b.id);
    book.author = newAuthor;

    console.log(book);
    res.redirect("/books");
})
app.get("/books/:id/edit", (req, res) => {
     let{id} = req.params;
      let book = books.find((b) =>id ===b.id);
      res.render("edit.ejs",{book});

})
app.delete("/books/:id",(req,res)=>{
    let{id} = req.params;
     books = books.filter((b) =>id !==b.id);
res.redirect("/books");
    
})

app.listen(port,()=>{
    console.log(`Listening on port ${port}`);
})