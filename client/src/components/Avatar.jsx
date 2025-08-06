import React from 'react'
import { FaRegCircleUser } from "react-icons/fa6";
import { useSelector } from 'react-redux';

const Avatar = ({userId, name, imageUrl, width, height}) => {

    const onlineUser = useSelector(state => state?.user?.onlineUser)

    let avatarName = ""

    if(name){
        const splitName = name.split(" ")

        if(splitName.length > 1){
            avatarName = splitName[0][0]+splitName[1][0]
        }else{
            avatarName = splitName[0][0]
        }
    }

    const bgColor = [
        'bg-slate-200',
        'bg-teal-200',
        'bg-red-200',
        'bg-green-200',
        'bg-yellow-200',
        'bg-gray-200',
        'bg-cyan-200',
        'bg-lime-200',
        'bg-blue-200',
        'bg-rose-200',
    ]

    const randomNumber = Math.floor(Math.random() * 10);

    const isOnline = onlineUser.includes(userId)

  return (
    <div className={`text-slate-800 rounded-full font-bold relative`} style={{width: width+"px", height: height+"px" }}>
        {
            imageUrl ? (
                <img
                    src={imageUrl}
                    width={width}
                    height={height}
                    alt={name}
                    className='overflow-hidden rounded-full'
                />
            ) : (
                name ? (
                    <div style={{width: width+"px", height: height+"px" }} className={`overflow-hidden rounded-full flex justify-center items-center text-xl ${bgColor[randomNumber]}`}>
                        {avatarName}
                    </div>
                ) : (
                    <FaRegCircleUser
                        size={width}
                    />
                )
            )
        }

        {
            isOnline && (
                <div className='bg-green-600 p-1 absolute bottom-1 -right-0 rounded-full z-10'></div>
            )
        }

    </div>
  )
}

export default Avatar
