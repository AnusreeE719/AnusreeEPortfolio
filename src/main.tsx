import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@/index.css'
import App from '@/App'
import SideBar from '@/components/SideBar'
import FloatingSideMenu from '@/components/FloatingSideMenu'
import Profile from '@/components/Profile'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <div className='min-h-screen lg:flex lg:justify-center lg:items-start lg:gap-10'>
      <SideBar />
      <FloatingSideMenu />
      <Profile />
      <App />
    </div>
   
  </StrictMode>,
)
