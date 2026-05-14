import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import Image_to_PNG from './Image_to_PNG'
import Image_to_JPG from './Image_to_JPG'
import Image_to_JPEG from './Image_to_JPEG'
import Image_to_PDF from './Images_to_PDF'
import Image_to_WEBP from './Image_to_WEBP'
import Pdf_to_JPG from './Pdf_to_JPG'
import Home from './Home'

function App() {
    const navigate = useNavigate()
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/Image_to_PNG" element={<Image_to_PNG />} />
      <Route path="/Image_to_JPG" element={<Image_to_JPG />} />
      <Route path="/Image_to_JPEG" element={<Image_to_JPEG />} />
      <Route path="/Image_to_PDF" element={<Image_to_PDF />} />
      <Route path="/Image_to_WEBP" element={<Image_to_WEBP />} />
      <Route path="/Pdf_to_JPG" element={<Pdf_to_JPG />} />
    </Routes>
  ) 
}


export default App