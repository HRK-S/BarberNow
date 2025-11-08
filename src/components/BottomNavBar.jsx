import React from 'react'
import { Home, Scissors } from 'lucide-react'

const BottomNavBar = ({ activeTab, onNavigate }) => {
  return (
    <footer className="bg-gray-900 p-4 flex justify-around items-center border-t border-gray-800 mt-auto">
      <button 
        className={`flex flex-col items-center ${activeTab === 'home' ? 'text-teal-400' : 'text-gray-500'}`}
        onClick={() => onNavigate('home')}
      >
        <Home size={24} />
        <span className="text-xs mt-1">Início</span>
      </button>
      <button 
        className={`flex flex-col items-center ${activeTab === 'profile' ? 'text-teal-400' : 'text-gray-500'}`}
        onClick={() => onNavigate('profile')}
      >
        {/* Ícone de bigode (simulado) */}
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 13c0-3 3-6 6-6s6 3 6 6c0 1-1 2-2 2H4c-1 0-2-1-2-2Z"/>
          <path d="M16 13c0-3 3-6 6-6s6 3 6 6c0 1-1 2-2 2h-8c-1 0-2-1-2-2Z"/>
        </svg>
        <span className="text-xs mt-1">Perfil</span>
      </button>
      <button 
        className={`flex flex-col items-center ${activeTab === 'schedule' ? 'text-teal-400' : 'text-gray-500'}`}
        onClick={() => onNavigate('schedule')}
      >
        <Scissors size={24} />
        <span className="text-xs mt-1">Agendamento</span>
      </button>
    </footer>
  )
}

export default BottomNavBar
