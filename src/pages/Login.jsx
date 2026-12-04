
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Dumbbell } from 'lucide-react'

export default function Login() {
  const [isRegister, setIsRegister] = useState(false)
  const [role, setRole] = useState('member')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  function handleSubmit(e) {
    e.preventDefault()

    if (isRegister) {
      const users = JSON.parse(localStorage.getItem('gymUsers') || '[]')

      if (users.some(user => user.email === email)) {
        alert('Account already exists. Please login.')
        return
      }

      users.push({
  name,
  email,
  password,
  role: 'member'
})

const members = JSON.parse(
  localStorage.getItem('gymMembers') || '[]'
)

members.push({
  id: Date.now(),
  name,
  email,
  plan: 'Not Assigned',
  status: 'Pending',
  payment: 'Pending'
})

localStorage.setItem('gymMembers', JSON.stringify(members))

      localStorage.setItem('gymUsers', JSON.stringify(users))
      alert('Registration successful! Please login.')
      setIsRegister(false)
      setPassword('')
      return
    }

    if (
      email === 'admin@gym.com' &&
      password === 'admin123'
    ) {
      localStorage.setItem('gymLoggedIn', JSON.stringify({
        name: 'Admin',
        email,
        role: 'admin'
      }))
      navigate('/admin')
      return
    }

    const users = JSON.parse(localStorage.getItem('gymUsers') || '[]')

    const user = users.find(
      item => item.email === email && item.password === password
    )

    if (user) {
      localStorage.setItem('gymLoggedIn', JSON.stringify(user))
      navigate('/member')
      return
    }

    if (email === 'member@gym.com' && password === 'member123') {
      localStorage.setItem('gymLoggedIn', JSON.stringify({
        name: 'Demo Member',
        email,
        role: 'member'
      }))
      navigate('/member')
      return
    }

    alert('Invalid email or password!')
  }

  return (
    <div className="min-h-screen bg-[#080808] flex items-center justify-center px-5 py-10">

      <div className="w-full max-w-md bg-[#151515] border border-white/10 rounded-2xl p-8 shadow-2xl">

        <div className="text-center mb-8">
          <Dumbbell size={42} className="text-red-500 mx-auto mb-3" />

          <h1 className="text-3xl font-black">
            TAYYAB'S <span className="text-red-500">FITNESS</span>
          </h1>

          <p className="text-gray-400 mt-2">
            Your fitness journey starts here
          </p>
        </div>

        <div className="grid grid-cols-2 bg-black rounded-lg p-1 mb-7">
          <button
            onClick={() => setIsRegister(false)}
            className={`py-3 rounded-md font-bold ${
              !isRegister ? 'bg-red-600 text-white' : 'text-gray-400'
            }`}
          >
            LOGIN
          </button>

          <button
            onClick={() => setIsRegister(true)}
            className={`py-3 rounded-md font-bold ${
              isRegister ? 'bg-red-600 text-white' : 'text-gray-400'
            }`}
          >
            REGISTER
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          {isRegister && (
            <div>
              <label className="text-sm text-gray-300">Full Name</label>
              <input
                required
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full mt-2 p-3 bg-black border border-gray-700 rounded-lg text-white"
              />
            </div>
          )}

          <div>
            <label className="text-sm text-gray-300">Email Address</label>
            <input
              required
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full mt-2 p-3 bg-black border border-gray-700 rounded-lg text-white"
            />
          </div>

          <div>
            <label className="text-sm text-gray-300">Password</label>
            <input
              required
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full mt-2 p-3 bg-black border border-gray-700 rounded-lg text-white"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-red-600 hover:bg-red-700 py-3 rounded-lg font-bold transition"
          >
            {isRegister ? 'CREATE ACCOUNT' : 'LOGIN'}
          </button>

        </form>

        <div className="mt-7 p-4 bg-black rounded-lg text-sm text-gray-400">
          <p className="text-white font-bold mb-2">Demo Credentials</p>
          <p>Admin: admin@gym.com</p>
          <p>Password: admin123</p>
          <div className="mt-2">
            <p>Member: member@gym.com</p>
            <p>Password: member123</p>
          </div>
        </div>

        <button
          onClick={() => navigate('/')}
          className="w-full text-gray-400 hover:text-white mt-6 text-sm"
        >
          ← Back to Home
        </button>

      </div>
    </div>
  )
}
