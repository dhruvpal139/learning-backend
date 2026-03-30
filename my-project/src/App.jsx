import React from 'react'
import Hello from './components/Hello'
import { useState,useEffect } from 'react';
import Display from './components/Display';
import History from './components/History';
import Button from './components/Button';
import Note from './components/Content';
import Course from './components/Course';
import axios from 'axios';
import noteService from './services/notes'

const App = (props) => {
  
  // const friends='Half stack application devlopment'
  // const part1={
  //   name:'Fundamnetal of react',
  //   exercise:10
  // }
  // const part2={
  //   name:'Using props',
  //   exercise:7
  // }
  // const part3={
  //   name:'State of a component',
  //   exercise:14
  // }
  // const parts=[part1,part2,part3];
  // console.log(parts);
  // const part={part1,part2,part3}
  // console.log(part)


  // const person={
  //   name:'Helsinki',
  //   age:35,
  // }

  // const [counter, setCounter] = useState(0);
  // const increaseOne=()=>setCounter(counter+1)
  // const reset=()=>setCounter(0);

  const courses = [
    {
      name: 'Half Stack application development',
      id: 1,
      parts: [
        {
          name: 'Fundamentals of React',
          exercises: 10,
          id: 1
        },
        {
          name: 'Using props to pass data',
          exercises: 7,
          id: 2
        },
        {
          name: 'State of a component',
          exercises: 14,
          id: 3
        },
        {
          name: 'Redux',
          exercises: 11,
          id: 4
        }
      ]
    }, 
    {
      name: 'Node.js',
      id: 2,
      parts: [
        {
          name: 'Routing',
          exercises: 3,
          id: 1
        },
        {
          name: 'Middlewares',
          exercises: 7,
          id: 2
        }
      ]
    }
  ]


  const [left, setLeft] = useState(0);
  const [right, setRight] = useState(0);
  const [allClicks, setAll] = useState([]);
  const [total, setTotal] = useState(0)
  const [value, setvalue] = useState(0);
  const [showAll, setShowAll] = useState(true);


  const Note=({note,toggleImportance})=>{
    const label=note.important
    ?'make not important':'make important'
    return(
      <li>{note.content}
      <button onClick={toggleImportance}>{label}</button>
      </li>
    )
  }
  const toggleImportanceOf = (id) => {
  const note = notes.find(n => n.id === id)
  const changedNote = { ...note, important: !note.important }

  noteService.update(id, changedNote).then(returnedNote => {
    setNotes(notes.map(note =>
      note.id === id ? returnedNote : note
    ))
  })
}
  const handleLeftClick = () => {
    setAll(allClicks.concat('L'))
    console.log('left before', left)
    setLeft(left + 1);
    console.log('left after', left)
    setTotal(left + right)
  }
  const handleRightClick = () => {
    setAll(allClicks.concat('R'))
    setRight(right + 1);
    setTotal(left + right)
  }

  const handleNewNote=(e)=>{
    console.log(e.target.value);
    setNewNote(e.target.value)
    
  }

  const addNote = (event) => {
  event.preventDefault()
  const noteObject = {
    content: newNote,
    important: Math.random() < 0.5,
    id: String(notes.length + 1),
  }
  noteService.create(noteObject).then(returnedNote=>{
    setNotes(notes.concat(returnedNote))
    setNewNote('')
  })

}
  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState('');
  const noteToShow=showAll?notes:notes.filter(note=>note.important)
  useEffect(() => {
    console.log('effect')
    noteService.getAll().then(initialNotes=>{
      setNotes(initialNotes)
    })
  }, []);
  console.log('render',notes.length,'notes');
  
  

  return (
    <div>
      {/* <Display counter={counter} />
      <button onClick={increaseOne}>Plus</button>
      <button onClick={reset}>Reset</button> */}

      {/* {left}
      <button onClick={handleLeftClick}>Left</button>
      <button onClick={handleRightClick}>Right</button>
      {right}
      <History allClicks={allClicks}/> */}

      {/* <Display value={value}/>
      <Button onClick={()=>setvalue(1000)} text='thousand' />
      <Button onClick={()=>setvalue(0)} text='reset' />
      <Button onClick={()=>setvalue(value+1)} text='increment'/> */}

      {/* <h1>Notes</h1>
      <ul>{notes.map(note=><Note key={note.id} note={note}/>)}</ul> */}


      {/* <Course course={courses}/> */}

      <h1>Notes</h1>
      <div>
        <button onClick={()=>setShowAll(!showAll)}>
          show {showAll?'important':'all'}
        </button>
      </div>
      <ul>
        {noteToShow.map(note=><Note
         key={note.id} 
         note={note}
         toggleImportance={()=>toggleImportanceOf(note.id)}
         />)}
      </ul>
      <form onSubmit={addNote}>
        <input value={newNote} onChange={handleNewNote}></input>
        <button type='submit'>Submit</button>
      </form>
    </div>
  )
}

export default App
