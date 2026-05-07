import React from 'react'

const ProfileInfo = (props) => {
    return (
        <div className='w-full mt-14 pt-1 pb-1 pl-5'>
            <h2 className='text-xl font-semibold'>{props.userName}</h2>
            <p className='w-55 text-gray-600'>{props.userRole}</p>
        </div>
    )
}

export default ProfileInfo