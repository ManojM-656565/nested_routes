import './App.css'
import { BrowserRouter , Routes,Route } from 'react-router-dom'
import DashboardLayout from './components/layouts/DashboardLayout'
import Overview from './pages/Dashboard/Overview'
import Profile from './pages/Settings/Profile'
import SettingsLayout from './components/layouts/SettingsLayout'
import Security from './pages/Settings/Security'
import NavBar from './components/layouts/NavBar'
import Reports from './pages/Dashboard/Reports'

function App() {
  

  return (
    <BrowserRouter>
    <NavBar/>
     <Routes>
      <Route path="dashboard" element={<DashboardLayout/>}>
      <Route path="settings" element={<SettingsLayout/>}>
        <Route path="profile" element={<Profile/>}/>
        <Route path="security" element={<Security/>}/>
      </Route>
       <Route path="overview" element={<Overview/>}/>
       <Route path="reports" element={<Reports/>}/>
      </Route>
     </Routes>
    </BrowserRouter>
  )
}

export default App
