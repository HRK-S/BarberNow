import React from 'react'
import { Scissors, MapPin, Clock } from 'lucide-react'
import BottomNavBar from './BottomNavBar'

const HomePage = ({ onNavigate }) => {
  return (
    <div className="flex flex-col h-full text-white">
      <header className="p-4 flex justify-between items-center">
        <span className="text-gray-400 text-sm">Home screen</span>
        <img src="https://placehold.co/40x40/777/FFF?text=User&font=roboto" alt="Avatar do usuário" className="w-10 h-10 rounded-full border-2 border-teal-400" />
      </header>

      <div className="flex justify-center my-4">
        <button className="px-10 py-2 bg-gray-800 border-2 border-teal-400 rounded-full text-white font-semibold" style={{ boxShadow: '0 0 15px 3px rgba(56, 189, 189, 0.4)' }}>
          Início
        </button>
      </div>

      <main className="flex-grow p-4 overflow-y-auto">
        <div className="bg-gray-900 rounded-2xl overflow-hidden">
          <img src="https://placehold.co/400x250/333/FFF?text=Baber+Shop&font=roboto" alt="Barbeiro cortando cabelo" className="w-full h-48 object-cover" />
          <div className="p-4">
            <div className="flex items-start space-x-3">
              <div className="bg-gray-800 p-3 rounded-lg">
                <Scissors className="text-teal-400" size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold">ANDRE BARBEARIA</h3>
                <p className="text-sm text-gray-400 flex items-center mt-1"><MapPin size={14} className="mr-1" />R. Sylvio Campolim, 299 - Sorocaba - SP</p>
                <p className="text-sm text-gray-400 flex items-center mt-1"><Clock size={14} className="mr-1" />Seg - Sab / 10 hr - 23 hr</p>
              </div>
            </div>
            <button className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg mt-4">Agendar agora</button>
          </div>
        </div>
      </main>

      <BottomNavBar activeTab="home" onNavigate={onNavigate} />
    </div>
  )
}

export default HomePage
