import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import axios from "axios"
import toast from 'react-hot-toast';
import { FaRegCircleUser } from "react-icons/fa6";

const CheckEmailPage = () => {
  const [data, setData] = useState({
    email: "",
  })

  const navigate = useNavigate()

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    setData((prev)=>{
      return{
        ...prev,
        [name] : value
      }
    })
  }

  const handleSubmit = async(e) => {
    e.preventDefault()
    e.stopPropagation()

    const backendUrl = import.meta.env.VITE_BACKEND_URL
    const URL = `${backendUrl}/api/checkemail`

    try {
      const response = await axios.post(URL, data);

      toast.success(response.data.message);

      if(response.data.success){
        setData({
          email: "",
        })

        navigate('/password', {
          state: response?.data?.data
        })
      }
    } catch (error) {
      toast.error(error?.response?.data?.message)
    }
  }

  return (
    <div className='mt-5'>
      <div className='bg-white w-full max-w-md rounded overflow-hidden p-4 mx-auto'>

        <div className='w-fit mx-auto mb-2'>
          <FaRegCircleUser
            size={70}
          />
        </div>
        
        <h3 className='text-center font-semibold'>Welcome to PingSpace</h3>

        <form className='grid gap-4 mt-5' onSubmit={handleSubmit}>
          <div className='flex flex-col gap-1'>
            <label htmlFor="email">Email: </label>
            <input
              type='email'
              id='email'
              name='email'
              placeholder='Enter your email'
              className='bg-slate-100 px-2 py-1 focus:outline-[#40b7ad]'
              value={data.email}
              onChange={handleChange}
              required
            />
          </div>

          <button
            className='bg-[#40b7ad] text-lg px-4 py-1 hover:bg-[#23998f] rounded mt-2 font-bold leading-relaxed tracking-wide'
          >
            Proceed to Login
          </button>
        </form>

        <p className='mt-3 text-center'>Don't have an account? <Link to={"/register"} className='hover:text-[#40b7ad] font-semibold'>Register</Link></p>
      </div>
    </div>
  )
}

export default CheckEmailPage
