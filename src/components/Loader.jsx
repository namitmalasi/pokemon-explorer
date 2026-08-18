import React from 'react'

const Loader = () => {
  return (
    <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <div className="animate-spin w-12 h-12 border-4 border-gray-200 border-t-gray-900 rounded-full mx-auto"></div>
              <p className="text-gray-500 mt-4">Loading Pokemons...</p>
            </div>
          </div>
  )
}

export default Loader