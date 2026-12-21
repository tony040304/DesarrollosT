import React from 'react'

const CardLogo = ({ children, position }) => {
  return (
    <div className={`flex items-center justify-center relative bg-white shadow-lg shadow-black/50 rounded-3xl p-2 w-20 h-20 ${position}`}>
      {children}
    </div>
  )
}

export default CardLogo