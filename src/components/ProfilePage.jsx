import React, { useState } from 'react'
import { ArrowLeft, Phone, Mail, Bell, LogOut } from 'lucide-react'
import BottomNavBar from './BottomNavBar'

const ProfilePage = ({ onNavigate, onLogout }) => {
  const [notifications, setNotifications] = useState(false)

  return (
    <div className="flex flex-col h-full text-white bg-black">
      <header className="p-4 flex items-center">
        <button onClick={() => onNavigate('home')} className="text-white"><ArrowLeft size={24} /></button>
        <span className="text-gray-400 text-sm ml-4">Perfil</span>
      </header>

      <div className="flex justify-center my-4">
        <button className="px-10 py-2 bg-gray-800 border-2 border-teal-400 rounded-full text-white font-semibold" style={{ boxShadow: '0 0 15px 3px rgba(56, 189, 189, 0.4)' }}>Perfil</button>
      </div>

      <main className="flex-grow p-4">
        <div className="bg-white text-gray-900 rounded-2xl overflow-hidden p-6 shadow-lg">
          <div className="flex items-center space-x-4 mb-4">
            <img src="https://placehold.co/60x60/333/FFF?text=MA&font=roboto" alt="Avatar do usuário" className="w-16 h-16 rounded-full" />
            <h3 className="text-xl font-bold">Marcelo Andrade</h3>
          </div>

          <hr className="border-gray-200 my-3" />

          <div className="flex items-center text-gray-700 py-3"><Phone size={20} className="mr-3 text-gray-500" /><span>11 99999-9999</span></div>

          <hr className="border-gray-200 my-3" />

          <div className="flex items-center text-gray-700 py-3"><Mail size={20} className="mr-3 text-gray-500" /><span>Exemplo@gmail.com</span></div>

          <hr className="border-gray-200 my-3" />

          <div className="flex items-center justify-between text-gray-700 py-3">
            <div className="flex items-center"><Bell size={20} className="mr-3 text-gray-500" /><span>Notificação</span></div>
            <button onClick={() => setNotifications(!notifications)} className={`w-12 h-6 rounded-full flex items-center p-1 transition-colors ${notifications ? 'bg-teal-500' : 'bg-gray-300'}`}>
              <div className={`w-4 h-4 bg-white rounded-full shadow-md transform transition-transform ${notifications ? 'translate-x-6' : ''}`}></div>
            </button>
          </div>

          <hr className="border-gray-200 my-3" />

          <button onClick={onLogout} className="flex items-center text-red-600 py-3"><LogOut size={20} className="mr-3" /><span>Sair</span></button>

        </div>
      </main>

      <BottomNavBar activeTab="profile" onNavigate={onNavigate} />
    </div>
  )
}

export default ProfilePage
