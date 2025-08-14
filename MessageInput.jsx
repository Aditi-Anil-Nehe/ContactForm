import React from 'react'

const MessageInput = ({onchange , value}) => {
  return (
    <div>
      <textarea placeholder='add your Message'
      value = {value}
      onChange={(e)=>onchange(e.target.value)}></textarea>
    </div>
  )
}

export default MessageInput
