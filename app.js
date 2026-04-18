const express = require("express");
const app = express();
// const PORT = 3000;
const PORT = process.env.PORT || 3000;

app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");

let posts = [];

// Home
app.get("/", (req, res) => {
  res.render("index", { posts });
});

// Create Post
app.post("/create", (req, res) => {
  const { title, content } = req.body;

  posts.push({
    id: Date.now(),
    title,
    content
  });

  res.redirect("/");
});

// Delete
app.post("/delete/:id", (req, res) => {
  const id = parseInt(req.params.id);
  posts = posts.filter(p => p.id !== id);
  res.redirect("/");
});

// Edit Page
app.get("/edit/:id", (req, res) => {
  const post = posts.find(p => p.id == req.params.id);
  res.render("edit", { post });
});

// Update
app.post("/update/:id", (req, res) => {
  const post = posts.find(p => p.id == req.params.id);
  post.title = req.body.title;
  post.content = req.body.content;
  res.redirect("/");
});

// About
app.get("/about", (req, res) => {
  res.render("about");
});

// Contact
app.get("/contact", (req, res) => {
  res.render("contact");
});

// app.listen(PORT, () => {
//   console.log(`Server running at http://localhost:${PORT}`);
// });

app.listen(PORT, () => console.log("Server running"));