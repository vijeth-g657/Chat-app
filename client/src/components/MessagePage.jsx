import React from 'react'
import { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'

const MessagePage = () => {

  const params = useParams()
  const socketConnection = useSelector(state => state?.user?.socketConnection)

  console.log("params", params.userId)

  useEffect(()=>{
    console.log("Hi")
    if(socketConnection){
      console.log("Hi2")
      // const handleConnect = () => {
      //   console.log('Socket connected:', socketConnection.id);
      //   console.log('newparams', params.userId);
      //   socketConnection.emit('message-page', params.userId);
      // };

      // socketConnection.on('connection', handleConnect);

      // return () => {
      //   socketConnection.off('connection', handleConnect);
      // };
      console.log('newparams', params.userId)
      socketConnection.emit('message-page', params.userId)
    }
  }, [socketConnection])

  return (
    <div>
      MessagePage
    </div>
  )
}

export default MessagePage
