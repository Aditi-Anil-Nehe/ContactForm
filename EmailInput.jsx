import React from 'react'

const EmailInput = ({inpuType , onchange , value}) => {
  return (
    <div>
      <input type={inpuType}
       placeholder='add your email here'
       value={value}
       onChange={(e)=>onchange(e.target.value)}/>
    </div>
  )
}

export default EmailInput
