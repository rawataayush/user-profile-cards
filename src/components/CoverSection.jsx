import React, { useState } from 'react'
import cover from '../assets/images/cover-javier.avif'

const CoverSection = (props) => {

    const [isFollowing, setisFollowing] = useState(false);

    const clickHandler = () => {
        if(isFollowing) {
            setisFollowing(false);
        }
        else{
            setisFollowing(true);
        }
    }

    return (
        <div className='relative'>
            <img className='rounded-3xl p-1 h-28 w-full object-cover object-top' src={props.cover} alt="cover image"/>
            <button className='absolute top-2 right-3  px-4 py-2 bg-gray-200 rounded-full' 
                onClick={
                    clickHandler
                }>{isFollowing? "Following" : "Follow"}
            </button>
        </div>
    )
}

export default CoverSection