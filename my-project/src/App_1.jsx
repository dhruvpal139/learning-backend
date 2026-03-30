import React, { useEffect, useState } from 'react'
import Filter from './components/Filter';
import axios from 'axios';
import personsService from './services/numbers'

const App_1 = () => {
    const [persons, setPersons] = useState([
        { name: 'Arto Hellas', number: '040-123456', id: 1 },
        { name: 'Ada Lovelace', number: '39-44-5323523', id: 2 },
        { name: 'Dan Abramov', number: '12-43-234345', id: 3 },
        { name: 'Mary Poppendieck', number: '39-23-6423122', id: 4 }
    ]);
    const [addNewName, setAddNewName] = useState('');
    const [filter, setFilter] = useState('');
    const [newnumber, setNewnumber] = useState('');
    const addName = (e) => {
        e.preventDefault()
        console.log('button clicked', newName)
        const nameExists = persons.find(
            person => person.name === newName
        )
        if (nameExists) {
            if(window.confirm(`${newName} is already in the person,replace the newnumber with the old one?` )){
                personsService.update(nameExists.id, {name: newName, number: newnumber}).then(updatedPerson=>{
                    setPersons(persons.map(p => p.id === nameExists.id ? updatedPerson : p))
                    setNewName('')
                    setNewnumber('')
                })
                .catch(error => {
                    console.error('Error updating person:', error)
                })
            }
        }else{
            personsService.create({name: newName, number: newnumber})
            .then(addedPerson => {
                setPersons(persons.concat(addedPerson))
                setNewName('')
                setNewnumber('')
            })
            .catch(error => {
                console.error('Error creating person:', error)
            })
        }
        
    }
    const hanldleNewName = (e) => {
        console.log(e.target.value);
        setNewName(e.target.value)

    }
    const handleNumber=(e)=>{
        console.log(e.target.value);
        setNewnumber(e.target.value)
        
    }
    const handleFilterChange=(e)=>{
        setFilter(e.target.value)
    }
    const personToShow=persons.filter(person=>
        person.name.toLocaleLowerCase().includes(filter.toLocaleLowerCase())
    )
    const [newName, setNewName] = useState('');
    return (
        <div>
            <h2>Phonebook</h2>
            <Filter value={filter} onChange={handleFilterChange}/>
            <form onSubmit={addName}>
                <div>
                    name:{newName}<input
                        value={newName}
                        onChange={hanldleNewName} /></div>
                <div>
                    <div>
                        number:{newnumber}
                        <input value={newnumber} onChange={handleNumber} />
                    </div>
                    <button type='submit'>
                        add
                    </button>
                </div>
            </form>
            <h2>Numbers</h2>
            <ul>
               {personToShow.map(person=>(
                <li key={person.id}>{person.name} - {person.number}</li>
               ))}
            </ul>
        </div>
    )
}

export default App_1
