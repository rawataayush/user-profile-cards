import React from 'react'
import CoverSection from './CoverSection'
import Avatar from './Avatar'
import ProfileInfo from './ProfileInfo'
import Stats from './Stats'
import SocialIcons from './SocialIcons'

const ProfileCard = (props) => {
    return (
        <div className='card relative w-80 rounded-3xl border border-zinc-700 bg-zinc-200 transition-all duration-300 hover:shadow-2xl'>
            <CoverSection cover={props.currentUser.cover} />
            <Avatar avatar={props.currentUser.avatar} />
            <ProfileInfo userName={props.currentUser.name} userRole={props.currentUser.role} />
            <Stats likes={props.currentUser.likes} posts={props.currentUser.posts} views={props.currentUser.views} />
            <SocialIcons />
        </div>
    )
}

export default ProfileCard