import express from "express";

const app = express();
const PORT = 8000;

app.get("/", (req,res)=>{
    res.send("backend says hello");
});

app.get("/api/health", (req,res)=>{
    res.json({
        status:"ok",
        message: "Server is healthy"
    });
});

app.get("/api/about",(req,res)=>{
    res.json({
        project:"class",
        version: "v1.1.0"
    });
});

app.listen((PORT),()=>{
    console.log(`Server started on ${PORT}`);
});

