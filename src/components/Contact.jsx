import React, { useRef } from 'react'
import { FaArrowRight } from 'react-icons/fa'
import emailjs from 'emailjs-com'
import { toast, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const Contact = () => {
  const form = useRef()

  const handleSubmit = (e) => {
    e.preventDefault()

    emailjs.sendForm(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      form.current,
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    )
    .then(
      (result) => {
        toast.success('Message sent successfully!')
        form.current.reset()
      },
      (error) => {
        toast.error('Failed to send message. Please try again.')
      }
    )
  }

  return (
    <div id='contact' className='py-20 min-h-screen'>
      <div className='max-w-7xl mx-auto px-6'>
        <div className='text-center mb-16'>
          <h1 className='text-4xl lg:text-5xl font-bold mb-6 '>Get In <span className='text-teal-800'>Touch</span></h1>
          <p className='mb-2'>Have a project in mind or want to discuss potential opportunities ?</p>
        </div>
        <div className='max-w-3xl mx-auto'>
          <form ref={form} onSubmit={handleSubmit} className='space-y-6'>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
              <div>
                <input name="user_name" className='px-4 py-3 w-full border border-zinc-500 rounded outline-none' placeholder='Enter Name' type="text" required />
              </div>
              <div>
                <input name="user_email" className='px-4 py-3 w-full border border-zinc-500 rounded outline-none' placeholder='Enter Email' type="email" required />
              </div>
            </div>
            <div>
              <input name="subject" className='px-4 py-3 w-full border border-zinc-500 rounded outline-none' placeholder='Enter Subject' type="text" required />
            </div>
            <div>
              <textarea name="message" className='px-4 py-3 w-full h-40 border border-zinc-500 rounded outline-none' placeholder='Enter Message' required />
            </div>
            <div className='flex items-center justify-center'>
              <button type="submit" className='flex items-center gap-2  px-8 py-4 bg-zinc-800 text-white text-center cursor-pointer hover:bg-zinc-900 transition rounded-full'>
                Send Message
                <FaArrowRight className='text-sm' />
              </button>
            </div>
          </form>
        </div>
      </div>
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  )
}

export default Contact