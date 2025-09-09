import { ArrowLeft } from 'lucide-react'
import React from 'react'

const Header = ({ children, appendTitle }) => {
    return (
        <div className='pt-4 md:pt-4 lg:pt-4 xl:pt-4 mt-24 md:mt-8 lg:mt-12 xl:mt-16'>
            <div
                className="px-4 md:px-6 lg:px-12 xl:px-24 2xl:px-48 pb-4 md:py-6 lg:py-6 xl:py-6 2xl:py-6 text-md md:text-2xl lg:text-2xl xl:text-2xl font-normal md:font-bold lg:font-bold xl:font-bold oswald-text"
            >
                <div className='flex gap-4 text-center'>
                    <button
                        onClick={() => window.history.back()}
                        className="text-gray-600 hover:text-gray-800 cursor-pointer"
                    >
                        <div className='flex items-center gap-1'>
                        <ArrowLeft />
                        <span className="text-lg">Back {appendTitle ? `to ${appendTitle}` : ''}</span> 
                        </div>
                    </button>
                    <div>
                        {children}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Header