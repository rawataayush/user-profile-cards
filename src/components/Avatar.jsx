import React from 'react'
import avatar from "../assets/images/avatar-javier.avif"

const Avatar = (props) => {
    return (
        <div className='absolute top-20 left-5'>
            <img className='p-0.5 rounded-full w-20 h-20 object-cover bg-gray-200' src={props.avatar} alt="" />
        </div>
    )
}

export default Avatar