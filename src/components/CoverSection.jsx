import React, { useState } from 'react'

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
        <div className='relative overflow-hidden rounded-t-3xl'>
            <img className='rounded-3xl p-1 h-28 w-full object-cover object-top transition-transform duration-500 hover:scale-105' src={props.cover} alt="cover image" loading="lazy"/>
            <button className='absolute top-2 right-3  px-4 py-2 bg-black text-white rounded-full transition-colors duration-300 hover:bg-zinc-800' 
                onClick={
                    clickHandler
                }>{isFollowing? "Following" : "Follow"}
            </button>
        </div>
    )
}

export default CoverSection