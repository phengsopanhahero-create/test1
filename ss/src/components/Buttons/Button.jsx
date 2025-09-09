import React from 'react'

const Button = ({children, className}) => {    
  return (
    <button
        className={`${className} text-white bg-amber-400 px-8 py-2 rounded-lg border border-transparent text-base font-medium cursor-pointer transition-colors duration-200 outline-none focus:outline-none`}
    >
        {children}
    </button>
  )
}

export default Button