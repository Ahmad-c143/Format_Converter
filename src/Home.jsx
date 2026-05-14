import React from 'react'
import { useNavigate } from 'react-router-dom'

function Home() {
  const navigate = useNavigate()

  return (
    <div className="min-h-[50vh] flex items-center justify-center p-4">

      <div className="w-full max-w-4xl flex flex-wrap justify-center gap-4">

        <span
          onClick={() => navigate('/Image_to_PNG')}
          className="flex-1 min-w-[180px] bg-gradient-to-r from-purple-500 to-pink-500 text-white p-4 rounded-2xl cursor-pointer text-center shadow-lg hover:scale-105 transition-all duration-200"
        >
          Image to PNG
        </span>

        <span
          onClick={() => navigate('/Image_to_JPG')}
          className="flex-1 min-w-[180px] bg-gradient-to-r from-purple-500 to-indigo-500 text-white p-4 rounded-2xl cursor-pointer text-center shadow-lg hover:scale-105 transition-all duration-200"
        >
          Image to JPG
        </span>

        <span
          onClick={() => navigate('/Image_to_JPEG')}
          className="flex-1 min-w-[180px] bg-gradient-to-r from-purple-500 to-emerald-500 text-white p-4 rounded-2xl cursor-pointer text-center shadow-lg hover:scale-105 transition-all duration-200"
        >
          Image to JPEG
        </span>
        <span
          onClick={() => navigate('/Image_to_PDF')}
          className="flex-1 min-w-[180px] bg-gradient-to-r from-purple-500 to-emerald-500 text-white p-4 rounded-2xl cursor-pointer text-center shadow-lg hover:scale-105 transition-all duration-200"
        >
          Image to PDF
        </span>
        <span
          onClick={() => navigate('/Image_to_WEBP')}
          className="flex-1 min-w-[180px] bg-gradient-to-r from-purple-500 to-emerald-500 text-white p-4 rounded-2xl cursor-pointer text-center shadow-lg hover:scale-105 transition-all duration-200"
        >
          Image to WEBP
        </span>
        <span
          onClick={() => navigate('/Pdf_to_JPG')}
          className="flex-1 min-w-[180px] bg-gradient-to-r from-purple-500 to-emerald-500 text-white p-4 rounded-2xl cursor-pointer text-center shadow-lg hover:scale-105 transition-all duration-200"
        >
          PDF to JPG
        </span>

      </div>

    </div>
  )
}

export default Home