import React from 'react'
import ProfileCard from './components/ProfileCard.jsx'
import usersData from './data/users.js'

const App = () => {

  return (
    <div className='w-screen h-screen flex items-center justify-between p-28 bg-gray-300'>
      {usersData.map((user) =>
        <ProfileCard key={user.id} currentUser={user} />
      )}
    </div>
  )
}

export default App