
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaSignOutAlt } from 'react-icons/fa'

const Profile = () => {
  const navigate = useNavigate()

  const [isEditing, setIsEditing] = useState(false)

  const [profile, setProfile] = useState(() => {
    const savedProfile = localStorage.getItem('velora-profile')

    return savedProfile
      ? JSON.parse(savedProfile)
      : {
          name: '',
          email: '',
          phone: '',
          address: ''
        }
  })

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    })
  }

  const handleSave = (e) => {
    e.preventDefault()

    localStorage.setItem('velora-profile', JSON.stringify(profile))
    setIsEditing(false)
  }

  const handleLogout = () => {
    navigate('/login')
  }

  const inputClass =
    'w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-brand-gold'

  return (
    <div className="min-h-screen bg-brand-cream px-4 py-12 sm:px-8">

      <div className="mx-auto max-w-4xl">

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-brand-navy">
            My Profile
          </h1>
          <p className="mt-2 text-gray-500">
            Manage your personal information.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl bg-white shadow-sm">

          {/* Profile Header */}
          <div className="flex flex-col items-center gap-4 bg-brand-navy px-6 py-10 text-white sm:flex-row sm:px-10">

            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-brand-gold text-3xl">
              <FaUser />
            </div>

            <div className="text-center sm:text-left">
              <h2 className="text-2xl font-bold">
                {profile.name || 'Your Name'}
              </h2>
              <p className="mt-1 text-gray-300">
                {profile.email || 'Your Email'}
              </p>
            </div>

          </div>

          {/* Profile Details */}
          <div className="p-6 sm:p-10">

            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-xl font-bold text-brand-navy">
                Personal Information
              </h3>

              <button
                type="button"
                onClick={() => setIsEditing(!isEditing)}
                className="font-semibold text-brand-gold hover:underline"
              >
                {isEditing ? 'Cancel' : 'Edit Profile'}
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-6">

              <div className="grid gap-6 sm:grid-cols-2">

                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm font-medium">
                    <FaUser /> Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={profile.name}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className={`${inputClass} disabled:bg-gray-100`}
                  />
                </div>

                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm font-medium">
                    <FaEnvelope /> Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={profile.email}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className={`${inputClass} disabled:bg-gray-100`}
                  />
                </div>

                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm font-medium">
                    <FaPhone /> Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={profile.phone}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className={`${inputClass} disabled:bg-gray-100`}
                  />
                </div>

                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm font-medium">
                    <FaMapMarkerAlt /> Address
                  </label>
                  <input
                    type="text"
                    name="address"
                    value={profile.address}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className={`${inputClass} disabled:bg-gray-100`}
                  />
                </div>

              </div>

              {isEditing && (
                <button
                  type="submit"
                  className="rounded-lg bg-brand-navy px-8 py-3 font-semibold text-white transition hover:bg-brand-gold"
                >
                  Save Changes
                </button>
              )}

            </form>

            <div className="mt-10 border-t border-gray-200 pt-6">

              <Link
                to="/orders"
                className="mb-5 block font-semibold text-brand-navy hover:text-brand-gold"
              >
                My Orders →
              </Link>

              <button
                onClick={handleLogout}
                className="flex items-center gap-2 font-semibold text-red-600 hover:text-red-700"
              >
                <FaSignOutAlt />
                Logout
              </button>

            </div>

          </div>
        </div>

      </div>
    </div>
  )
}

export default Profile
