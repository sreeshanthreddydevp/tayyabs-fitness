
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Dumbbell, User, CreditCard, CalendarCheck,
  LogOut, Clock, CheckCircle, Menu, X
} from 'lucide-react'

export default function MemberDashboard() {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [menuOpen, setMenuOpen] = useState(false)

  const [activeTab, setActiveTab] = useState('Overview')

  const attendance = JSON.parse(
    localStorage.getItem('gymAttendance') || '[]'
  )

  const memberRecords = JSON.parse(
    localStorage.getItem('gymMembers') || '[]'
  )

  const memberRecord = memberRecords.find(
    member => member.email === user?.email
  )

  useEffect(() => {
    const loggedInUser = JSON.parse(
      localStorage.getItem('gymLoggedIn') || 'null'
    )

    if (!loggedInUser || loggedInUser.role !== 'member') {
      navigate('/login')
    } else {
      setUser(loggedInUser)
    }
  }, [navigate])

  function logout() {
    localStorage.removeItem('gymLoggedIn')
    navigate('/login')
  }

  if (!user) return null

  const myAttendance = attendance.filter(
    item => item.memberId === memberRecord?.id
  )

  const navItems = [
    { name: 'Overview', icon: Dumbbell },
    { name: 'My Profile', icon: User },
    { name: 'Membership', icon: CreditCard },
    { name: 'Attendance', icon: CalendarCheck },
  ]

  return (
    <div className="min-h-screen bg-[#090909] text-white flex">

      {/* SIDEBAR */}
      <aside className={`fixed md:static inset-y-0 left-0 z-50 w-64 bg-[#141414] border-r border-white/10 p-6 flex flex-col transition-transform ${
        menuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
      }`}>

        <div className="flex justify-between items-center mb-10">
          <h2 className="text-xl font-black">
            TAYYAB'S <span className="text-red-500">GYM</span>
          </h2>

          <button className="md:hidden" onClick={() => setMenuOpen(false)}>
            <X />
          </button>
        </div>

        <p className="text-gray-500 text-xs mb-4">MEMBER MENU</p>

        {navItems.map(item => {
          const Icon = item.icon

          return (
            <button
              key={item.name}
              onClick={() => {
                setActiveTab(item.name)
                setMenuOpen(false)
              }}
              className={`flex items-center gap-3 p-3 rounded-lg mb-2 text-left ${
                activeTab === item.name
                  ? 'bg-red-600'
                  : 'text-gray-400 hover:bg-white/5'
              }`}
            >
              <Icon size={19} />
              {item.name}
            </button>
          )
        })}

        <button
          onClick={logout}
          className="mt-auto flex items-center gap-3 p-3 text-red-400"
        >
          <LogOut size={19} /> Logout
        </button>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 min-w-0 p-5 md:p-8">

        <header className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-3">
            <button className="md:hidden" onClick={() => setMenuOpen(true)}>
              <Menu />
            </button>

            <div>
              <p className="text-gray-400 text-sm">Welcome back</p>
              <h1 className="text-2xl md:text-3xl font-black">
                {user.name}
              </h1>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-2 bg-[#171717] p-3 rounded-lg">
            <div className="w-9 h-9 rounded-full bg-red-600 flex items-center justify-center font-bold">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <span className="text-sm">{user.name}</span>
          </div>
        </header>

        {/* OVERVIEW */}
        {activeTab === 'Overview' && (
          <div>

            <div className="bg-gradient-to-r from-red-800 to-red-600 rounded-2xl p-7 mb-7">
              <p className="text-red-100">TAYYAB'S FITNESS GYM</p>
              <h2 className="text-3xl md:text-4xl font-black mt-3">
                TRAIN HARD. STAY STRONG.
              </h2>
              <p className="mt-3 text-red-100">
                Keep pushing towards your fitness goals.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">

              <div className="bg-[#171717] border border-white/10 rounded-xl p-6">
                <CreditCard className="text-red-500 mb-4" size={28} />
                <p className="text-gray-400">Membership Plan</p>
                <h2 className="text-2xl font-black mt-2">
                  {memberRecord?.plan || 'Not Assigned'}
                </h2>
              </div>

              <div className="bg-[#171717] border border-white/10 rounded-xl p-6">
                <CalendarCheck className="text-red-500 mb-4" size={28} />
                <p className="text-gray-400">Attendance Records</p>
                <h2 className="text-2xl font-black mt-2">
                  {myAttendance.length}
                </h2>
              </div>

              <div className="bg-[#171717] border border-white/10 rounded-xl p-6">
                <CheckCircle className="text-green-500 mb-4" size={28} />
                <p className="text-gray-400">Membership Status</p>
                <h2 className="text-2xl font-black mt-2">
                  {memberRecord?.status || 'Pending'}
                </h2>
              </div>

            </div>

            <div className="bg-[#171717] border border-white/10 rounded-xl p-6 mt-7">
              <h2 className="text-xl font-bold mb-4">Recent Attendance</h2>

              {myAttendance.slice(-5).reverse().map(item => (
                <div key={item.id} className="flex justify-between py-4 border-b border-white/10">
                  <span>{item.date}</span>
                  <span className="text-green-400">Present</span>
                </div>
              ))}

              {myAttendance.length === 0 && (
                <p className="text-gray-400">
                  Your attendance records will appear here.
                </p>
              )}
            </div>

          </div>
        )}

        {/* PROFILE */}
        {activeTab === 'My Profile' && (
          <div className="bg-[#171717] border border-white/10 rounded-xl p-7 max-w-2xl">
            <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center text-2xl font-black mb-5">
              {user.name.charAt(0).toUpperCase()}
            </div>

            <h2 className="text-2xl font-bold mb-6">Personal Information</h2>

            <div className="space-y-5">
              <div>
                <p className="text-gray-400 text-sm">Full Name</p>
                <p className="font-semibold mt-1">{user.name}</p>
              </div>

              <div>
                <p className="text-gray-400 text-sm">Email Address</p>
                <p className="font-semibold mt-1">{user.email}</p>
              </div>

              <div>
                <p className="text-gray-400 text-sm">Account Type</p>
                <p className="font-semibold mt-1">Gym Member</p>
              </div>
            </div>
          </div>
        )}

        {/* MEMBERSHIP */}
        {activeTab === 'Membership' && (
          <div className="bg-[#171717] border border-white/10 rounded-xl p-7 max-w-2xl">
            <CreditCard size={35} className="text-red-500 mb-5" />

            <h2 className="text-2xl font-black">My Membership</h2>

            <div className="mt-6 space-y-5">
              <div>
                <p className="text-gray-400 text-sm">Selected Plan</p>
                <h3 className="text-xl font-bold">
                  {memberRecord?.plan || 'No Plan Assigned'}
                </h3>
              </div>

              <div>
                <p className="text-gray-400 text-sm">Membership Status</p>
                <span className={memberRecord?.status === 'Active' ? 'text-green-400' : 'text-red-400'}>
                  {memberRecord?.status || 'Pending'}
                </span>
              </div>

              <div className="bg-black rounded-lg p-4">
                <p className="text-gray-400 text-sm">
                  Payment Information
                </p>
                <p className="mt-2 text-yellow-400">
                  Demo payment – Not connected to a payment gateway
                </p>
              </div>
            </div>
          </div>
        )}

        {/* ATTENDANCE */}
        {activeTab === 'Attendance' && (
          <div className="bg-[#171717] border border-white/10 rounded-xl p-6">
            <CalendarCheck size={32} className="text-red-500 mb-4" />

            <h2 className="text-xl font-bold mb-5">My Attendance History</h2>

            {myAttendance.slice().reverse().map(item => (
              <div key={item.id} className="flex justify-between border-b border-white/10 py-4">
                <span>{item.date}</span>
                <span className="text-green-400 flex items-center gap-2">
                  <CheckCircle size={16} /> Present
                </span>
              </div>
            ))}

            {myAttendance.length === 0 && (
              <p className="text-gray-400">
                No attendance records available yet.
              </p>
            )}
          </div>
        )}

      </main>
    </div>
  )
}
