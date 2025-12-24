import { Navigate, Route, Routes } from 'react-router-dom'

import HomePage from './pages/HomePage'
import CreateAccountPage from './pages/CreateAccountPage'
import SignInPage from './pages/SignInPage'
import AccountSettingsPage from './pages/AccountSettingsPage'

const App = () => (
  <Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/create-account" element={<CreateAccountPage />} />
    <Route path="/login" element={<SignInPage />} />
    <Route path="/account-settings" element={<AccountSettingsPage />} />
    <Route path="*" element={<Navigate replace to="/" />} />
  </Routes>
)

export default App
