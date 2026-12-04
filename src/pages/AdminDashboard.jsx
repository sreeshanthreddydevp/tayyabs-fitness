
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, Users, CreditCard, CalendarCheck,
  MessageSquare, LogOut, Dumbbell, Plus, Trash2,
  Menu, X
} from 'lucide-react'

const initialMembers = [
  { id: 1, name: 'Rahul Sharma', email: 'rahul@gmail.com', plan: 'Monthly', status: 'Active' },
  { id: 2, name: 'Arjun Kumar', email: 'arjun@gmail.com', plan: 'Quarterly', status: 'Active' },
  { id: 3, name: 'Priya Reddy', email: 'priya@gmail.com', plan: 'Yearly', status: 'Expired' },
]

const initialEnquiries = [
  { id: 1, name: 'Vikram', phone: '9876543210', message: 'Interested in monthly membership' },
  { id: 2, name: 'Sneha', phone: '9876501234', message: 'Want to know about personal training' },
]

const initialPlans = [
  { name: 'Monthly', duration: '1 Month', price: 1500 },
  { name: 'Quarterly', duration: '3 Months', price: 4000 },
  { name: 'Yearly', duration: '12 Months', price: 12000 },
]

export default function AdminDashboard() {
  const navigate = useNavigate()

  const [admin, setAdmin] = useState(null)
  const [activeTab, setActiveTab] = useState('Dashboard')
  const [menuOpen, setMenuOpen] = useState(false)

  const [members, setMembers] = useState(() =>
    JSON.parse(localStorage.getItem('gymMembers') || 'null') || initialMembers
  )

  const [attendance, setAttendance] = useState(() =>
    JSON.parse(localStorage.getItem('gymAttendance') || '[]')
  )

  const [enquiries, setEnquiries] = useState(() =>
    JSON.parse(localStorage.getItem('gymEnquiries') || 'null') || initialEnquiries
  )

  const [plans, setPlans] = useState(initialPlans)

  const [newName, setNewName] = useState('')
  const [newEmail, setNewEmail] = useState('')
  const [newPlan, setNewPlan] = useState('Monthly')

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('gymLoggedIn') || 'null')

    if (!user || user.role !== 'admin') {
      navigate('/login')
    } else {
      setAdmin(user)
    }
  }, [navigate])

  useEffect(() => {
    localStorage.setItem('gymMembers', JSON.stringify(members))
  }, [members])

  useEffect(() => {
    localStorage.setItem('gymAttendance', JSON.stringify(attendance))
  }, [attendance])

  useEffect(() => {
    localStorage.setItem('gymEnquiries', JSON.stringify(enquiries))
  }, [enquiries])

  function logout() {
    localStorage.removeItem('gymLoggedIn')
    navigate('/login')
  }

  function addMember(e) {
    e.preventDefault()

    const member = {
      id: Date.now(),
      name: newName,
      email: newEmail,
      plan: newPlan,
      status: 'Active'
    }

    setMembers([...members, member])
    setNewName('')
    setNewEmail('')
    setNewPlan('Monthly')
    alert('Member added successfully!')
  }

  function deleteMember(id) {
    if (window.confirm('Delete this member?')) {
      setMembers(members.filter(member => member.id !== id))
    }
  }

  function markAttendance(member) {
    const today = new Date().toLocaleDateString()

    const alreadyMarked = attendance.some(
      item => item.memberId === member.id && item.date === today
    )

    if (alreadyMarked) {
      alert('Attendance already marked today!')
      return
    }

    setAttendance([
      ...attendance,
      {
        id: Date.now(),
        memberId: member.id,
        name: member.name,
        date: today
      }
    ])

    alert('Attendance marked!')
  }

  if (!admin) return null

  const activeMembers = members.filter(member => member.status === 'Active').length

  const stats = [
    { title: 'Total Members', value: members.length, icon: Users },
    { title: 'Active Members', value: activeMembers, icon: Dumbbell },
    { title: 'Attendance Records', value: attendance.length, icon: CalendarCheck },
    { title: 'New Enquiries', value: enquiries.length, icon: MessageSquare },
  ]

  const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard },
    { name: 'Members', icon: Users },
    { name: 'Membership Plans', icon: CreditCard },
    { name: 'Attendance', icon: CalendarCheck },
    { name: 'Enquiries', icon: MessageSquare },
  ]

  return (
    <div className="min-h-screen bg-[#090909] text-white flex">

      {/* SIDEBAR */}
      <aside className={`fixed md:static inset-y-0 left-0 z-50 w-64 bg-[#141414] border-r border-white/10 p-6 flex flex-col transition-transform ${menuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>

        <div className="flex items-center justify-between mb-10">
          <h2 className="text-xl font-black">
            TAYYAB'S <span className="text-red-500">GYM</span>
          </h2>
          <button className="md:hidden" onClick={() => setMenuOpen(false)}>
            <X />
          </button>
        </div>

        <p className="text-xs text-gray-500 mb-4">ADMIN MENU</p>

        <div className="space-y-2">
          {navItems.map(item => {
            const Icon = item.icon

            return (
              <button
                key={item.name}
                onClick={() => {
                  setActiveTab(item.name)
                  setMenuOpen(false)
                }}
                className={`w-full flex items-center gap-3 p-3 rounded-lg text-left ${
                  activeTab === item.name
                    ? 'bg-red-600 text-white'
                    : 'text-gray-400 hover:bg-white/5'
                }`}
              >
                <Icon size={19} />
                {item.name}
              </button>
            )
          })}
        </div>

        <button
          onClick={logout}
          className="mt-auto flex items-center gap-3 text-red-400 p-3 hover:bg-white/5 rounded-lg"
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
              <p className="text-gray-400 text-sm">Welcome back, Admin</p>
              <h1 className="text-2xl md:text-3xl font-black">{activeTab}</h1>
            </div>
          </div>

          <div className="hidden sm:block text-sm text-gray-400">
            {admin.email}
          </div>
        </header>

        {/* DASHBOARD */}
        {activeTab === 'Dashboard' && (
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
              {stats.map(stat => {
                const Icon = stat.icon

                return (
                  <div key={stat.title} className="bg-[#171717] border border-white/10 p-5 rounded-xl">
                    <div className="flex justify-between items-center">
                      <p className="text-gray-400 text-sm">{stat.title}</p>
                      <Icon className="text-red-500" />
                    </div>
                    <h2 className="text-3xl font-black mt-4">{stat.value}</h2>
                  </div>
                )
              })}
            </div>

            <div className="bg-[#171717] rounded-xl border border-white/10 p-6">
              <h2 className="text-xl font-bold mb-5">Recent Members</h2>
              {members.slice(-5).reverse().map(member => (
                <div key={member.id} className="flex justify-between gap-3 border-b border-white/10 py-4">
                  <div>
                    <p className="font-semibold">{member.name}</p>
                    <p className="text-gray-500 text-sm">{member.email}</p>
                  </div>
                  <span className="text-red-400 text-sm">{member.plan}</span>
                </div>
              ))}
              {members.length === 0 && <p className="text-gray-400">No members yet.</p>}
            </div>
          </div>
        )}

        {/* MEMBERS */}
        {activeTab === 'Members' && (
          <div className="space-y-6">
            <form onSubmit={addMember} className="bg-[#171717] p-5 rounded-xl border border-white/10">
              <h2 className="font-bold text-lg mb-4">Add New Member</h2>
              <div className="grid md:grid-cols-3 gap-3">
                <input required value={newName} onChange={e => setNewName(e.target.value)} placeholder="Member name" className="bg-black p-3 rounded-lg border border-gray-700" />
                <input required type="email" value={newEmail} onChange={e => setNewEmail(e.target.value)} placeholder="Email address" className="bg-black p-3 rounded-lg border border-gray-700" />
                <select value={newPlan} onChange={e => setNewPlan(e.target.value)} className="bg-black p-3 rounded-lg border border-gray-700">
                  {plans.map(plan => <option key={plan.name}>{plan.name}</option>)}
                </select>
              </div>
              <button className="mt-4 bg-red-600 px-5 py-3 rounded-lg font-bold flex items-center gap-2">
                <Plus size={18} /> Add Member
              </button>
            </form>

            <div className="bg-[#171717] rounded-xl border border-white/10 p-5 overflow-x-auto">
              <h2 className="font-bold text-lg mb-4">All Members ({members.length})</h2>
              <table className="w-full text-sm min-w-[600px]">
                <thead className="text-gray-400 border-b border-white/10">
                  <tr>
                    <th className="text-left p-3">Name</th>
                    <th className="text-left p-3">Email</th>
                    <th className="text-left p-3">Plan</th>
                    <th className="text-left p-3">Status</th>
                    <th className="text-left p-3">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {members.map(member => (
                    <tr key={member.id} className="border-b border-white/5">
                      <td className="p-3">{member.name}</td>
                      <td className="p-3 text-gray-400">{member.email}</td>
                      <td className="p-3">{member.plan}</td>
                      <td className="p-3">
                        <span className={member.status === 'Active' ? 'text-green-400' : 'text-red-400'}>
                          {member.status}
                        </span>
                      </td>
                      <td className="p-3">
                        <button onClick={() => deleteMember(member.id)} className="text-red-400">
                          <Trash2 size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* PLANS */}
        {activeTab === 'Membership Plans' && (
          <div className="grid md:grid-cols-3 gap-5">
            {plans.map(plan => (
              <div key={plan.name} className="bg-[#171717] border border-white/10 rounded-xl p-6">
                <Dumbbell className="text-red-500 mb-4" size={30} />
                <h2 className="text-2xl font-black">{plan.name}</h2>
                <p className="text-gray-400 mt-2">{plan.duration}</p>
                <p className="text-3xl font-black text-red-500 mt-5">₹{plan.price.toLocaleString('en-IN')}</p>
                <p className="text-gray-500 text-sm mt-3">Demo membership price</p>
              </div>
            ))}
          </div>
        )}

        {/* ATTENDANCE */}
        {activeTab === 'Attendance' && (
          <div className="bg-[#171717] border border-white/10 rounded-xl p-5 overflow-x-auto">
            <h2 className="text-xl font-bold mb-5">Mark Today's Attendance</h2>
            <table className="w-full min-w-[500px] text-sm">
              <thead className="text-gray-400">
                <tr>
                  <th className="text-left p-3">Member</th>
                  <th className="text-left p-3">Plan</th>
                  <th className="text-left p-3">Action</th>
                </tr>
              </thead>
              <tbody>
                {members.map(member => (
                  <tr key={member.id} className="border-t border-white/10">
                    <td className="p-3">{member.name}</td>
                    <td className="p-3">{member.plan}</td>
                    <td className="p-3">
                      <button
                        onClick={() => markAttendance(member)}
                        disabled={member.status !== 'Active'}
                        className="bg-red-600 disabled:bg-gray-700 px-3 py-2 rounded-lg"
                      >
                        Mark Present
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <h2 className="text-xl font-bold mt-8 mb-4">Attendance History</h2>
            {attendance.slice().reverse().map(item => (
              <div key={item.id} className="flex justify-between border-t border-white/10 py-3">
                <span>{item.name}</span>
                <span className="text-gray-400">{item.date}</span>
              </div>
            ))}
            {attendance.length === 0 && <p className="text-gray-400">No attendance records yet.</p>}
          </div>
        )}

        {/* ENQUIRIES */}
        {activeTab === 'Enquiries' && (
          <div className="space-y-4">
            {enquiries.map(item => (
              <div key={item.id} className="bg-[#171717] border border-white/10 rounded-xl p-5 flex flex-wrap justify-between gap-4">
                <div>
                  <h3 className="font-bold">{item.name}</h3>
                  <p className="text-gray-400 text-sm mt-1">{item.phone}</p>
                  <p className="mt-3">{item.message}</p>
                </div>
                <button
                  onClick={() => setEnquiries(enquiries.filter(e => e.id !== item.id))}
                  className="text-red-400 flex items-center gap-2"
                >
                  <Trash2 size={17} /> Remove
                </button>
              </div>
            ))}
            {enquiries.length === 0 && <p className="text-gray-400">No enquiries available.</p>}
          </div>
        )}

      </main>
    </div>
  )
}
