const express = require('express')
const app = express()
// const path = require("path")


const notes = []
let noteID = 1

function print_Url_Method(req,res,next){
    console.log(req.url)
    console.log(req.method)
    next()

}
app.use(print_Url_Method)
app.use(express.json())
// app.use(express.static(path.join(__dirname, "public")));
app.get("/", (req, res) => {
    res.redirect("/index.html");
});


app.get('/notes',(req,res)=>{
    res.status(200).json(notes)
})

app.get('/notes/:id',(req,res)=>{
    const id = Number(req.params.id)
    const note = notes.find(n =>n.id=== id) 
    if(!note){
        return res.status(404).json({
            message :"Note not found"
        })
    }

    res.status(200).json(note)

})

app.post('/notes',(req,res)=>{
    const {title,content=""} = req.body
    if(!title || !title.trim()){
       return res.status(400).json({
            message:"Title is empty"
        })
    }

    const newNote = {
        id:noteID++,
        title:title.trim(),
        content:content
    }
    notes.push(newNote)
    res.status(201).json({
        message:"Note is created successfully",
        note:newNote
    })
})

app.delete('/notes/:id',(req,res)=>{
    const id  = Number(req.params.id)
    const noteIndex = notes.findIndex((n)=>n.id===id)
    if(noteIndex==-1){
        return res.status(400).json({
            message:"Note No found"
        })
    }
    const delNote = notes.splice(noteIndex,1)[0]

     res.status(200).json({
        message:"Note is deleted successfully",
        note:delNote
    })

 
})

if (require.main === module) {
    app.listen(3000, () => {
        console.log("Server is connected");
    });
}


module.exports = app;
