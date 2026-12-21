import React from 'react'

<<<<<<< Updated upstream
const CardLogo = ({ children }) => {
  return (
    <div className='flex items-center justify-center bg-white shadow-lg shadow-black/50 rounded-3xl p-2 w-20 h-20'>
=======
const CardLogo = ({ children, position }) => {
  return (
    <div className={`flex items-center justify-center relative bg-white shadow-lg shadow-black/50 rounded-3xl p-2 w-20 h-20 ${position}`}>
>>>>>>> Stashed changes
      {children}
    </div>
  )
}

export default CardLogo