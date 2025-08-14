import React, { useState } from 'react'
import NameInput from './NameInput'
import EmailInput from './EmailInput'
import SubjectInput from './SubjectInput'
import MessageInput from './MessageInput'
import SendMessage from './SendMessage'
import './ContactForm.css'

const ContactForm = () => {

    const [name,setName]=useState()
    const [email,setEmail]=useState()
    const [subject, setSubject]=useState()
    const [message, setMessage]=useState()
    
    function clearForm(){
         setName('')
   setEmail('')
   setSubject('')
   setMessage('')
    }

    function ValidForm(){
        console.log(name);
        if(!name || !name.trim()){
            alert('name required')
            return false
        
        }
        return true
      }

function ValidForm(){
        console.log(email);
        if(!email || !email.trim()){
            alert('email required')
            return false
        }
        return true
      }
    
      function ValidForm(){
        console.log(subject);
        if(!subject || !subject.trim()){
            alert('subject required')
            return false
        }
        return true
      }
    

function HandleContactForm(event){
   event.preventDefault()
   console.log(name)
   console.log(email)
   console.log(subject)
   console.log(message)
   if(!ValidForm()) return;
   const payload = {name , email , subject , message}
   console.log(payload)
   localStorage.setItem('ContactForm',JSON.stringify(payload))
clearForm()
alert('form submit')
  
}

  return (
    <div className='ContactContainer'>
      <form className='FormContainer' onSubmit={HandleContactForm}>
        <NameInput inpuType='text' onchange={setName} value={name}/>
        <EmailInput inpuType='email' onchange={setEmail} value={email}/>
        <SubjectInput inpuType='text' onchange={setSubject} value={subject}/>
        <MessageInput onchange={setMessage} value={message}/>
        <SendMessage inpuType='submit'/>
      </form>
    </div>
  )
}

export default ContactForm
