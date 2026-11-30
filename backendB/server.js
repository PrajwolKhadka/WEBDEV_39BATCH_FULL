import express from "express";

const app = express();
const PORT = 8000;

app.use(express.json());
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

let students = [
  { id: 1, name: "Nirjala", course: "BSC" },
  { id: 2, name: "Norman", course: "BSC" },
  { id: 3, name: "Samir", course: "BSC" },
  { id: 4, name: "Nikesh", course: "BSC" },
];
let nxtId = 5;

app.post("/api/createStudents", (req, res) => {
  const { name, course } = req.body;
  if (!name || !course) {
    return res.status(400).json({ message: "Chal vak khai naam ra course" });
  }
  const newStudent = { id: nxtId++, name, course };
  students.push(newStudent);
  res.status(201).json(newStudent);
});

app.put("/api/updateStudent/:id", (req, res) => {
  const id = Number(req.params.id);
  const { name, course } = req.body;
  const student = students.find((s) => s.id === id);
  if (!student) {
    return res.status(404).json({ message: "xaina students" });
  }
  if (!name || !course) {
    return res.status(400).json({ message: "khai ta naam ra course" });
  }
  student.name = name;
  student.course = course;
  res.json(student);
});

app.delete("/api/delStudents/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = students.findIndex((s) => s.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Student xaina" });
  }

  const removed = students.splice(index, 1)[0];
  res.json({ message: "Stundent delted", student: removed });
});

app.patch("/api/patchStudents/:id",(req,res)=>{
    const id = Number(req.params.id);
    const student = students.find((s)=> s.id === id);

    if(!student){
        return res.status(404).json({message:"Not found"});
    }
    const {name,course} = req.body;
    if(name !== undefined) student.name = name;
    if(course!== undefined) student.course = course
    res.json(student);
});

app.get("/api/students", (req, res) => {
  res.json(students);
});

app.get("/api/students/:id", (req, res) => {
  const id = Number(req.params.id);
  const student = students.find((s) => s.id === id);
  if (!student) {
    return res.status(404).json({ message: "Student has no record" });
  }
  res.json(student);
});

app.get("/", (req, res) => {
  res.send("Backend says hello to you!");
  res.send("Backend says hello to you!");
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
    version: "v1.2.1",
  });
});

app.listen(PORT, () => {
  console.log(`Server is runnin on ${PORT}`);
});
