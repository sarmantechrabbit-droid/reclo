import React from 'react'
import TopBar from '../components/layout/TopBar'

function AuthHeader() {
  return (
    <div>
        <TopBar />
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <span
            className="
    text-[32px]
    leading-[40px]
    font-bold
    font-['Playfair_Display']
    text-[#0A0A0A]
  "
          >
            Reclo
          </span>
        </div>
      </div>

    </div>
  )
}

export default AuthHeader