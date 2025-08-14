import React from 'react'

const SendMessage = ({inpuType}) => {
  return (
    <div>
      <input type={inpuType} 
      value="send message"
      />
    </div>
  )
}

export default SendMessage
