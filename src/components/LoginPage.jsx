import React, { useState } from 'react'
import { Mail, Lock, Eye, EyeOff, Square, CheckSquare } from 'lucide-react'
import { GoogleIcon, FacebookIcon, AppleIcon } from './SocialIcons'
import { supabase } from '../lib/supabase'

const LoginPage = ({ onLogin, onNavigateToSignUp }) => {
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    if (!email) return setError('Preencha o e-mail')
    if (!password) return setError('Preencha a senha')
    setLoading(true)
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password })
      setLoading(false)
      if (error) {
        // mostrar alerta nativo com a mensagem de erro (ex: Email not confirmed)
        window.alert(`Erro no login: ${error.message}`)
        setError(error.message)
        return
      }
      window.alert('Login efetuado com sucesso')
      if (onLogin) onLogin(data)
      else console.log('login success', data)
    } catch (err) {
      setLoading(false)
      window.alert(`Erro inesperado: ${err.message || err}`)
      setError(err.message || 'Erro inesperado')
    }
  }

  return (
    <div className="p-6 text-white flex flex-col h-full">
      <header className="text-center text-gray-400 text-sm mb-8">Login</header>

      <div className="text-center my-8">
        <h1 className="text-4xl font-serif" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
          BaberNow
        </h1>
      </div>

      <h2 className="text-3xl font-bold text-center mb-10">Login</h2>

      <form className="space-y-5" onSubmit={handleSubmit}>
        <div className="flex items-center bg-gray-900 border border-gray-700 rounded-lg p-3">
          <Mail className="text-gray-400 mr-3" size={20} />
          <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="exemplo@gmail.com" className="bg-transparent w-full text-white outline-none placeholder-gray-500" />
        </div>

        <div className="flex items-center bg-gray-900 border border-gray-700 rounded-lg p-3">
          <Lock className="text-gray-400 mr-3" size={20} />
          <input value={password} onChange={(e) => setPassword(e.target.value)} type={showPassword ? 'text' : 'password'} placeholder="••••••••" className="bg-transparent w-full text-white outline-none placeholder-gray-500" />
          <button type="button" onClick={() => setShowPassword(!showPassword)}>
            {showPassword ? <EyeOff className="text-gray-400" size={20} /> : <Eye className="text-gray-400" size={20} />}
          </button>
        </div>

        <div className="flex items-center">
          <button type="button" onClick={() => setRememberMe(!rememberMe)} className="mr-2">
            {rememberMe ? <CheckSquare className="text-gray-400" size={20} /> : <Square className="text-gray-400" size={20} />}
          </button>
          <span className="text-gray-400 text-sm">Lembrar de mim</span>
        </div>

        {error && <div className="text-red-400 text-sm">{error}</div>}

        <button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-teal-500 to-green-500 text-white font-bold py-3 rounded-full shadow-lg" style={{ boxShadow: '0 0 15px 5px rgba(56, 189, 189, 0.4)' }}>
          {loading ? 'Entrando...' : 'Entrar'}
        </button>
      </form>

      {/* Erros e sucessos são exibidos via alert() nativo */}

      <div className="flex items-center my-8">
        <hr className="flex-grow border-gray-700" />
        <span className="mx-4 text-gray-500 text-sm">ou continua com</span>
        <hr className="flex-grow border-gray-700" />
      </div>

      <div className="flex justify-center space-x-6 mb-8">
        <button className="bg-gray-800 p-3 rounded-full border border-gray-700">
          <GoogleIcon />
        </button>
        <button className="bg-gray-800 p-3 rounded-full border border-gray-700">
          <FacebookIcon />
        </button>
        <button className="bg-gray-800 p-3 rounded-full border border-gray-700">
          <AppleIcon />
        </button>
      </div>

      <footer className="text-center mt-auto text-sm text-gray-400">
        Não tem uma conta? <button type="button" onClick={onNavigateToSignUp} className="font-bold text-teal-400">Criar uma conta</button>
      </footer>
    </div>
  )
}

export default LoginPage
