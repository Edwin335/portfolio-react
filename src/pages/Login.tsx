
import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import Button from '../components/ui/Button'
import Field from '../components/ui/Field'
import Input from '../components/ui/Input'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()
  const { session, loading: checkingSession, signIn } = useAuth()

  async function handleLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    setError('')
    setLoading(true)

    try {
      await signIn(email, password)
      navigate('/admin')
    } catch {
      setError('Correo electrónico o contraseña incorrectos.')
    } finally {
      setLoading(false)
    }
  }

  // Si ya hay una sesión activa, ir directo al panel.
  if (!checkingSession && session) {
    return <Navigate to="/admin" replace />
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-app-bg px-6">
      <section className="w-full max-w-md rounded-2xl border border-white/10 bg-white/[0.03] p-8">
        <h1 className="text-center text-3xl font-bold text-white">
          Panel administrativo
        </h1>

        <p className="mt-3 text-center text-gray-400">
          Inicia sesión para administrar tus proyectos.
        </p>

        <form onSubmit={handleLogin} className="mt-8 space-y-5">
          <Field label="Correo electrónico" variant="auth">
            <Input
              variant="auth"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="correo@ejemplo.com"
              required
            />
          </Field>

          <Field label="Contraseña" variant="auth">
            <Input
              variant="auth"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Tu contraseña"
              required
            />
          </Field>

          {error && (
            <p className="text-sm text-red-400" role="alert">
              {error}
            </p>
          )}

          <Button type="submit" size="block" disabled={loading}>
            {loading ? 'Iniciando sesión...' : 'Iniciar sesión'}
          </Button>
        </form>
      </section>
    </main>
  )
}

export default Login
