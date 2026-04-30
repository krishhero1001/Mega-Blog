import React, { useState, useEffect } from 'react'
import './App.css'
import { useDispatch } from 'react-redux'
import authService from './appwrite/auth'
import { Header, Footer } from './components'
import { Outlet } from 'react-router-dom'
import { login, logout } from './store/authSlice'

function App() {
  const [loading, setLoading] = useState(true)
  const dispatch = useDispatch()

  useEffect(() => {
    authService.getCurrentUser()
      .then((userData) => {
        if (userData) {
          dispatch(login({ userData }))
        } else {
          dispatch(logout())
        }
      })
      .finally(() => setLoading(false))
  }, [dispatch])

  return !loading ? (
    <div className='min-h-screen flex flex-wrap content-between bg-gray-400'>
      <div className='w-full block'>
        <Header />
        <main>
          {/* Outlet will render the child routes defined in your router */}
          <Outlet /> 
        </main>
        <Footer />
      </div>
    </div>
  ) : (
    <div className="flex items-center justify-center h-screen bg-gray-400">
       <p className="text-white text-xl">Loading...</p>
    </div>
  )
}

export default App