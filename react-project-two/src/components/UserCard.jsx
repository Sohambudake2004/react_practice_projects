import React from 'react'
import lovepic from '../assets/lovepic.png'
import "./UserCard.css"

const UserCard = () => {
  return (
    <div className='user-container'>
        <p id='user-name'>Love babbar</p>
        <img id='user-img' src={lovepic} alt='love'></img>
        <p id='user-desc'>Description of Love Babbar</p>     
    </div>  
  )
}

export default UserCard
