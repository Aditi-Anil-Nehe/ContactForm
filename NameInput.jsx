import React from 'react'

const NameInput = ({inpuType , onchange , value}) => {
  return (
    <div>
      <input type={inpuType} 
      placeholder='enter your name here'
      value ={value}
      onChange={(e)=>onchange(e.target.value)}/>
      
    </div>
  )
}

export default NameInput
