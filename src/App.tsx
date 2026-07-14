import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { ToastProvider } from './hooks/useToast'
import { UserStateProvider } from './hooks/useUserState'
import { Home } from './pages/Home'
import { EventDetails } from './pages/EventDetails'
import { Register } from './pages/Register'
import { MyEvents } from './pages/MyEvents'
import { About } from './pages/About'
import { NotFound } from './pages/NotFound'

export default function App() {
  return (
    <ToastProvider>
      <UserStateProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/events/:eventId" element={<EventDetails />} />
            <Route path="/events/:eventId/register" element={<Register />} />
            <Route path="/my-events" element={<MyEvents />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </UserStateProvider>
    </ToastProvider>
  )
}
