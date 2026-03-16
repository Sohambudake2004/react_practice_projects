import React from 'react'

const Card = (props) => {
  return (
    <div>
        {props.name}
    </div>
  )
}

//or
// const Card = ({name}) => {
//     return (
//       <div>
//           {name}
//       </div>
//     )
// }

export default Card