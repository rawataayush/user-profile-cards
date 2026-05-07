import React from 'react'
import cover from '../assets/images/cover-javier.avif'

const CoverSection = (props) => {
    return (
        <div className='relative'>
            <img className='rounded-3xl p-1 h-28 w-full object-cover object-top' src={props.cover} alt="cover image"/>
            <button className='absolute top-2 right-3  px-4 py-2 bg-gray-200 rounded-full'>Follow +</button>
        </div>
    )
}

export default CoverSection