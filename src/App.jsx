import React from 'react'
import ProfileCard from './components/ProfileCard.jsx'
import usersData from './data/users.js'

const App = () => {

  return (
    <div className='w-full h-full flex flex-wrap items-center justify-center gap-10 p-28 bg-gray-300'>
      {usersData.map((user) =>
        <ProfileCard key={user.id} currentUser={user} />
      )}
    </div>
  )
}

export default App