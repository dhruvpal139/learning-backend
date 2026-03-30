import React from 'react'

const Hello = ({person}) => {
    const{name,age}=person;
    const bornyear=()=>new Date().getFullYear()-age
  return (
    <div>
      <p>Hello {name},you are {age}year old</p>
      <p>You are born in {bornyear()}</p>
    </div>
  )
}

export default Hello
