import React from 'react'
import './Contact.css'

const Contact = () => {
  return (
    <div className='contact'>
        <form action="https://formspree.io/f/mykzwjrl" method="POST" >
            <input type="text" name="username" placeholder='Enter Your Name...' required  />
            <input type="email" placeholder='Email' required/>
            <textarea name="message" placeholder='Message' required></textarea>
            <button>
                Submit
            </button>
        </form>
    </div>
  )
}

export default Contact