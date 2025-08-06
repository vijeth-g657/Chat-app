import React, { useEffect } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import axios from "axios"
import { useDispatch, useSelector } from 'react-redux'
import { logout, setOnlineUser, setSocketConnection, setUser } from '../redux/userSlice'
import Sidebar from '../components/Sidebar'
import logo6 from '../assets/PingSpace6.png'
import io from 'socket.io-client'


const Home = () => {

  const user = useSelector(state => state.user)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()

  // console.log("user", user);

  const fetchUserDetials = async()=>{
    try {
      const backendUrl = import.meta.env.VITE_BACKEND_URL
      const URL = `${backendUrl}/api/user-details`
      const response = await axios({
        url: URL,
        withCredentials: true
      })

      dispatch(setUser(response.data.data))

      if(response.data.data.logout){ 
        dispatch(logout())
        navigate('/email')
      }

      console.log("Current User Details", response);
    } catch (error) {
      console.log("error", error);
    }
  }

  useEffect(()=>{
    fetchUserDetials()
  }, [])

  /* Socket Connection */
  useEffect(()=>{
    const backendUrl = import.meta.env.VITE_BACKEND_URL
    const socketConnection = io(backendUrl, {
      auth: {
        token: localStorage.getItem('token')
      },
    })

    socketConnection.on('onlineUser', (data)=>{
      dispatch(setOnlineUser(data))
      console.log(data)
    })

    dispatch(setSocketConnection(socketConnection))

    return ()=>{
      socketConnection.disconnect()
    }
  }, [])

  console.log("user", user);

  const basePath = location.pathname === '/'

  return (
    <div className='grid lg:grid-cols-[320px_1fr] h-screen max-h-screen'>
      <section className={`bg-white ${!basePath && 'hidden'} lg:block`}>
        <Sidebar/>
      </section>

      {/* { Message section} */}
      <section className={`${basePath && 'hidden'}`}>
        <Outlet/>
      </section>

      <div className={`justify-center items-center flex-col gap-2 hidden ${!basePath ? "hidden" : "lg:flex"}`}>
        <div>
          <img
            src={logo6}
            width={250}
            alt='logo'
          />
        </div>
        <p className='text-lg mt-2 text-slate-500'>Select user to send message</p>
      </div>
    </div>
  )
}

export default Home
