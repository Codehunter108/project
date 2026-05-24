const http = require('http');
const mongoose = require('mongoose');
mongoose.connect("mongodb://localhost:27017/firstdb").then(()=>{
    console.log("connected to database");
}).catch((err)=>{
    console.log(err);
});
const studendSchema = new mongoose.Schema({
    name:String,
    email:String,
    course:String,
    age:Number
})
const Student = mongoose.model("Student",studendSchema);
const server =  http.createServer((req,resp)=>{
    if (req.url==="/add") {
        const student = new Student({
            name:"John Doe",
            email:"paswanrishabh777@gamil.com",
            course:"computer science",
            age:20})
        student.save().then(()=>{
            resp.end("student added")
        }).catch((err)=>{
            console.log(err);
        })
    }else if(req.url==="/students"){
        Student.find().then((students)=>{
            resp.end(JSON.stringify(students))  
        }).catch((err)=>{
            console.log(err);
        })
    }else if(req.url==="/update"){
        Student.updateOne({name:"John Doe"},{age:21}).then(()=>{
            resp.end("student updated") 
        }).catch((err)=>{
            console.log(err);
        }
        )
    }else if(req.url==="/delete"){
        Student.deleteOne({name:"John Doe"}).then(()=>{
            resp.end("student deleted") 
        }).catch((err)=>{
            console.log(err);
        }
        )


server.listen(3004,()=>{
    console.log("running");
})
