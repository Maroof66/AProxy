import {BrowserRouter,Route,Routes} from 'react-router-dom'
import {AuthProvider} from './contexts/AuthContext'
import {ThemeProvider} from './contexts/ThemeContext'
import {ProtectedRoute} from './components/ProtectedRoute'
import {Welcome} from './pages/Welcome'
import {Login} from './pages/Login'
import {StudentHome} from './pages/StudentHome'
import {FacultyHome} from './pages/FacultyHome'
function AppRoutes(){return <Routes><Route path="/" element={<Welcome/>}/><Route path="/login/:role" element={<Login/>}/><Route element={<ProtectedRoute roles={['student']}/> }><Route path="/student" element={<StudentHome/>}/></Route><Route element={<ProtectedRoute roles={['faculty','admin']}/> }><Route path="/faculty" element={<FacultyHome/>}/></Route><Route path="*" element={<Welcome/>}/></Routes>}
export default function App(){return <ThemeProvider><AuthProvider><BrowserRouter><AppRoutes/></BrowserRouter></AuthProvider></ThemeProvider>}