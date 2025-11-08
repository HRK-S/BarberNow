import React, { useState } from 'react'
import { Mail, Lock, Eye, EyeOff } from 'lucide-react'
import { supabase } from '../lib/supabase'

const SignUpPage = ({ onSignUp, onNavigateToLogin }) => {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  return (
    <div className="p-6 text-white flex flex-col h-full">
      <header className="text-center text-gray-400 text-sm mb-8">Criar Conta</header>

      <div className="text-center my-8">
        <h1 className="text-4xl font-serif" style={{ fontFamily: "'Cormorant Garamond', serif" }}>BaberNow</h1>
      </div>

      <h2 className="text-3xl font-bold text-center mb-10">Criar Conta</h2>

      <form className="space-y-5" onSubmit={async (e) => {
        e.preventDefault()
        setError(null)
        if (!email) return setError('Preencha o e-mail')
        if (!password || password.length < 6) return setError('Senha deve ter ao menos 6 caracteres')
        setLoading(true)
        const { data, error } = await supabase.auth.signUp({ email, password })
        setLoading(false)
        if (error) {
          // mostrar alerta nativo do navegador
          window.alert(`Erro: ${error.message}`)
          setError(error.message)
          return
        }
        window.alert('Cadastro criado com sucesso. Verifique seu e-mail para confirmar a conta.')
        if (onSignUp) onSignUp(data)
      }}>
        <div className="flex items-center bg-gray-900 border border-gray-700 rounded-lg p-3">
          <Mail className="text-gray-400 mr-3" size={20} />
          <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="exemplo@gmail.com" className="bg-transparent w-full text-white outline-none placeholder-gray-500" />
        </div>

        <div className="flex items-center bg-gray-900 border border-gray-700 rounded-lg p-3">
          <Lock className="text-gray-400 mr-3" size={20} />
          <input value={password} onChange={(e) => setPassword(e.target.value)} type={showPassword ? 'text' : 'password'} placeholder="Crie sua senha" className="bg-transparent w-full text-white outline-none placeholder-gray-500" />
          <button type="button" onClick={() => setShowPassword(!showPassword)}>
            {showPassword ? <EyeOff className="text-gray-400" size={20} /> : <Eye className="text-gray-400" size={20} />}
          </button>
        </div>
        
        {/* Removido campo de confirmação de senha: somente uma senha é necessária para cadastro */}

        {error && <div className="text-red-400 text-sm">{error}</div>}

        <button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-teal-500 to-green-500 text-white font-bold py-3 rounded-full shadow-lg" style={{ boxShadow: '0 0 15px 5px rgba(56, 189, 189, 0.4)' }}>
          {loading ? 'Criando...' : 'Criar Conta'}
        </button>
      </form>

      <footer className="text-center mt-auto text-sm text-gray-400">Já tem uma conta? <button type="button" onClick={onNavigateToLogin} className="font-bold text-teal-400">Fazer Login</button></footer>
      {/* Erros já são exibidos via alert() e também mostramos uma mensagem inline abaixo do formulário */}
    </div>
  )
}

export default SignUpPage
