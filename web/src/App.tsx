import { Route, Routes } from "react-router"
import RegistrationPage from "./pages/RegistrationPage"
import TermsPage from "./pages/TermsPage"
import PrivacyPage from "./pages/PrivacyPage"
import LoginPage from "./pages/LoginPage"
import { ProtectedRoute, PublicOnlyRoute } from "./components/protected-route"
import HomePage from "./pages/HomePage"

export function App() {
  return (
    <Routes>
      <Route element={<PublicOnlyRoute />}>
        <Route path="/registration" element={<RegistrationPage/>}></Route>
        <Route path="/login" element={<LoginPage/>}></Route>
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<HomePage />}/>
      </Route>

      <Route path="/terms" element={<TermsPage/>}></Route>
      <Route path="/privacy" element={<PrivacyPage/>}></Route>
    </Routes>    
  )
}

export default App
