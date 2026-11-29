import express from "express";

const app = express();
const PORT = 8000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("backend says hello");
});

let students = [
  { id: 1, name: "Ayusha", course: "Computing" },
  { id: 2, name: "Sashank", course: "Computing" },
  { id: 3, name: "Adhar", course: "Computing" },
  { id: 4, name: "Bhagirath", course: "Computing" },
];

let nxtId = 5;

app.post("/api/studCreate", (req, res) => {
  const { name, course } = req.body;

  if (!name || !course) {
    return res
      .status(400)
      .json({ message: "Students name or course is not defined" });
  }
  const newStudent = { id: nxtId++, name, course };
  students.push(newStudent);

  res.status(201).json(newStudent);
});

app.put("/api/updateStudents/:id",(req,res)=>{
    const id = Number(req.params.id);
    const {name,course} = req.body;
    const student = students.find((s)=> s.id === id);

    if(!student){
        return res.status(404).json({message:"Student vetena"});
    }
    if(!name || !course){
        return res.status(400).json({message:"Name or course not defined"});
    }
    student.name = name;
    student.course = course;
    res.json(student);

})

app.delete("/api/delStudents/:id",(req,res)=>{
    const id = Number(req.params.id);
    const index = students.findIndex((s) => s.id === id);

    if(index === -1){
        return res.status(404).json({message:"hawaaa"});
    }

    const removed = students.splice(index,1)[0];
    
    res.json({message: "Student deleted", student:removed})
});


app.get("/api/studets", (req, res) => {
  res.json(students);
});

app.get("/api/students/:id", (req, res) => {
  const id = Number(req.params.id);
  const student = students.find((s) => s.id === id);
  if (!student) {
    return res.status(404).json({ message: "Student has no data in record" });
  }
  res.json(student);
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "Server is healthy",
  });
});

app.get("/api/about", (req, res) => {
  res.json({
    project: "class",
    version: "v1.1.0",
  });
});

app.listen(PORT, () => {
  console.log(`Server started on ${PORT}`);
});
