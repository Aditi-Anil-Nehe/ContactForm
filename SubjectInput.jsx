import React from 'react'

const SubjectInput = ({inpuType , onchange ,value}) => {
  return (
    <div>
      <input input={inpuType} 
      placeholder='add subject'
      value={value}
      onChange={(e)=>onchange(e.target.value)}

      />
    </div>
  )
}

export default SubjectInput
