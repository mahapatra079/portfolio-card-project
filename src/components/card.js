
import Header from "./Header"
import Avatar from "./Avatar"
import PersonalInfo from "./PersonalInfo"
import Bio from "./Bio"

import './Portfolio.css'

function Card() {
  return (
    <div className="card-container">
        <Header />
        <div className="card-content">
            <Avatar />
            <PersonalInfo />
            <Bio />
        </div>
    </div>
    
  )
}

export default Card;
