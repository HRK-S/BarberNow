import React, { useState } from 'react'
import LoginPage from './components/LoginPage'
import SignUpPage from './components/SignUpPage'
import HomePage from './components/HomePage'
import ProfilePage from './components/ProfilePage'

export default function App() {
  const [currentPage, setCurrentPage] = useState('login') // 'login', 'home', 'signup', 'profile'

  const handleLogin = () => setCurrentPage('home')
  const handleSignUp = () => setCurrentPage('home')
  const handleLogout = () => setCurrentPage('login')

  const navigateTo = (page) => {
    if (page === 'schedule') {
      console.log('Navegação para Agendamento ainda não implementada.')
      return
    }
    setCurrentPage(page)
  }

  return (
    <div className="min-h-screen bg-gray-800 flex items-center justify-center p-4 font-sans">
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@700&family=Inter:wght@400;500;700&display=swap');`}</style>
      <div className="w-full max-w-sm h-[800px] bg-black rounded-[40px] border-8 border-gray-600 shadow-2xl overflow-hidden relative" style={{ fontFamily: "'Inter', sans-serif" }}>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-gray-600 rounded-b-xl z-10"></div>
        <div className="h-full overflow-y-auto">
          {currentPage === 'login' && <LoginPage onLogin={handleLogin} onNavigateToSignUp={() => navigateTo('signup')} />}
          {currentPage === 'signup' && <SignUpPage onSignUp={handleSignUp} onNavigateToLogin={() => navigateTo('login')} />}
          {currentPage === 'home' && <HomePage onNavigate={navigateTo} />}
          {currentPage === 'profile' && <ProfilePage onNavigate={navigateTo} onLogout={handleLogout} />}
        </div>
      </div>
    </div>
  )
}
