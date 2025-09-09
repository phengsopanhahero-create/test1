import React from 'react'

const Ceremony = () => {
    return (
        <div className="pt-4 md:pt-4 lg:pt-4 xl:pt-4 my-8 md:my-4 lg:my-4 xl:my-8 px-4 md:px-12 lg:px-24 xl:px-48 2xl:px-96">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-md md:text-2xl lg:text-2xl xl:text-2xl font-normal md:font-bold lg:font-bold xl:font-bold oswald-text">LATEST EVENT OR CEREMONY</h2>

                <button
                    className="inline-flex items-center mt-4 bg-yellow-500 text-white font-bold px-6 py-3 rounded-full hover:bg-yellow-600 transition"
                    // onClick={handleSeeMoreEvents}
                >
                    See All Events →
                </button>

            </div>
        </div>
    )
}

export default Ceremony