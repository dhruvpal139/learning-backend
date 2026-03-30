import express from 'express'
import cors from 'cors'

const app=express()
app.use(cors())
app.use(express.json())

let persons=[
    { 
      "id": "1",
      "name": "Arto Hellas", 
      "number": "040-123456"
    },
    { 
      "id": "2",
      "name": "Ada Lovelace", 
      "number": "39-44-5323523"
    },
    { 
      "id": "3",
      "name": "Dan Abramov", 
      "number": "12-43-234345"
    },
    { 
      "id": "4",
      "name": "Mary Poppendieck", 
      "number": "39-23-6423122"
    }
]

app.get('/', (request, response) => {
  response.send('<h1>Hello World!</h1>')
})

app.get('/api/persons', (request, response) => {
  response.json(persons)
})

app.get('/api/info',(req,res)=>{
    const len=persons.length
    const date=new Date()
    res.send(`<h1>Phonebook has info for ${len} people</h1>
        <p>${date}</p>`)

})

app.get(`/api/persons/:id`,(req,res)=>{
    const id=req.params.id;
    const person=persons.find(n=>n.id===id)
    if(person){
        res.json(person)
    }else{
        res.status(400).end()
    }
})

app.delete('/api/persons/:id',(req,res)=>{
    const id=req.params.id;
    persons=persons.filter(n=>n.id!==id);
    res.status(204).end()

})

const generateId=()=>{
    const maxID=persons.length>0?Math.max(...persons.map(n=>Number(n.id))):0
    return String(maxID+1);
}

app.post('/api/persons',(req,res)=>{
    const body=req.body
    console.log(body);
    const newExists=persons.find(n=>n.name===body.name);
    if(newExists){
        return res.status(400).json({
            error:'name must be unique'
        })
    }

    if(!body.number||!body.name){
        return res.status(400).json({
            error:'name or number missing'
        })
    }
    const person={
        number:body.number,
        name:body.name,
        id:generateId()
    }
    persons=persons.concat(person)
    res.json(person)
    
})


const PORT = 3002
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})