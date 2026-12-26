import express from "express";
const app = express();

const port =3000;
const blogs=[];

app.use(express.urlencoded({extended:true}));

app.get("/",(req,res)=>{
    res.render("index.ejs", {blogs: blogs});
});

app.post("/create",(req,res)=>{
    const ans = {blogName: req.body.blogName, blogContent: req.body.blogContent};
    blogs.push(ans);
    res.redirect("/");
});

app.post("/delete/:index",(req,res)=>{
    blogs.splice(req.params.index, 1);
    res.redirect("/");
});

app.get("/blogname/:index",(req,res)=>{
    if(blogs[req.params.index]){
        res.render("blogview.ejs",{index: req.params.index, blogs: blogs, editing:false});
    }
    else res.status(404).send("Blog not found");
});

app.get("/edit/:index",(req,res)=>{
    if(blogs[req.params.index]){
        res.render("blogview.ejs",{index: req.params.index, blogs: blogs, editing:true});
    }
    else res.status(404).send("Blog not found");  
});

app.post("/submit/:index",(req,res)=>{
    

})

app.listen(port,()=>{
    console.log(`Server running on port ${port}`);
});