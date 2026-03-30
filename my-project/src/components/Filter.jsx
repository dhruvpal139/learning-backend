import React from 'react'

const Filter = ({value,onChange}) => {
  return (
    <div>
      filter shown:<input value={value} onChange={onChange}></input>
    </div>
  )
}

export default Filter
