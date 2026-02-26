// CaptchaButton.tsx
'use client'

import { useState } from 'react'
import ReCAPTCHA from 'react-google-recaptcha'

interface CotizarConCaptchaProps {
  link: string
  label?: string
}

const CaptchaButton = ({ link, label = 'Cotizar' }: CotizarConCaptchaProps) => {
  const [showModal, setShowModal] = useState(false)
  const [verified, setVerified] = useState(false)

  const handleButtonClick = () => {
    setShowModal(true)
  }

  const handleCaptchaChange = (token: string | null) => {
    if (token) {
      setVerified(true)
      const newWindow = window.open(link, '_blank')
      
      if (!newWindow || newWindow.closed || typeof newWindow.closed === 'undefined') {
        window.location.href = link
      }
      
      setTimeout(() => {
        setShowModal(false)
        setVerified(false)
      }, 300)
    }
  }

  const handleCloseModal = () => {
    setShowModal(false)
    setVerified(false)
  }

  return (
    <>
      <button
        onClick={handleButtonClick}
        className="text-center bg-transparent text-white font-league-spartan md:text-lg text-sm border-2 border-white px-8 py-2 rounded-lg hover:bg-white hover:text-black transition duration-300"
      >
        {label}
      </button>

      {showModal && (
        <div 
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4"
          onClick={handleCloseModal}
        >
          <div 
            className="bg-white rounded-lg p-6 max-w-md w-full relative shadow-2xl m-20 font-montserrat"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={handleCloseModal}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-2xl font-bold"
            >
              ×
            </button>
            
            <h3 className="md:text-xl text-lg font-semibold text-gray-800 mb-4 text-center">
              Verificación de seguridad
            </h3>
            
            <p className="text-gray-600 mb-6 text-center text-sm">
              Por favor, completa la verificación para continuar
            </p>
            
            <div className="flex justify-center">
              <ReCAPTCHA
                sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY as string}
                onChange={handleCaptchaChange}
              />
            </div>

            {verified && (
              <div className="mt-4 text-center text-green-600 font-semibold font-montserrat">
                Verificado
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}

export default CaptchaButton