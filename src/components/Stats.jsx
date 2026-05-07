import React from 'react'

const Stats = (props) => {
    return (
        <div className='h-16 w-full border border-gray-300 mt-10 flex items-center justify-around text-center'>
            <div>
                <h3 className='text-xl font-semibold'>{props.likes}</h3>
                <p className='text-gray-600'>Likes</p>
            </div>
            <div>
                <h3 className='text-xl font-semibold'>{props.posts}</h3>
                <p className='text-gray-600'>Posts</p>
            </div>
            <div>
                <h3 className='text-xl font-semibold'>{props.views}</h3>
                <p className='text-gray-600'>Views</p>
            </div>
        </div>
    )
}

export default Stats
