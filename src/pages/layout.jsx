import { Outlet } from 'react-router-dom'
import { useState } from 'react'
import { Header } from '@/components'
import AppCreationWizard from '@/components/app/create-app/AppCreationWizard'
import Navbar from '@/components/shared/Navbar'

const AppLayout = () => {
  const [showCreateApp, setShowCreateApp] = useState(false)

  return (
    <div className="flex flex-col h-screen">
      <Header />

      {/* pass handler to navbar */}
      <Navbar onCreateApp={() => setShowCreateApp(true)} />

      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>

      {/* CREATE APP MODAL */}
      {showCreateApp && (
        <AppCreationWizard
          onClose={() => setShowCreateApp(false)}
          onComplete={(newApp) => {
            console.log('Created App:', newApp)
            setShowCreateApp(false)
            // later: API call or global state update
          }}
        />
      )}
    </div>
  )
}

export default AppLayout
