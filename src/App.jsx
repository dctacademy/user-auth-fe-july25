import { Routes, Route, Link } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { useEffect } from 'react'
import './App.css'
import Home from './pages/Home'
import About from './pages/About'
import Login from './pages/Login'
import Register from './pages/Register'
import Contact from './pages/Contact'
import Dashboard from './pages/Dashboard'
import Account from './pages/Account'
import { logout, fetchUser } from './slices/authSlice'
import PrivateRoute from './components/PrivateRoute'
import NotesForm from './components/NotesForm'
import NotesList from './pages/NotesList'

function App() {
  const dispatch = useDispatch(); 
  const isLoggedIn = useSelector((state) => {
    return state.auth.isLoggedIn; 
  }); 

  useEffect(() => {
    if(localStorage.getItem('token')) {
        
          dispatch(fetchUser()); 
        
    }
  }, []); 

  if(localStorage.getItem('token') && !isLoggedIn) {
    return <p>Loading...</p>
  }

  return (
    <>
      <nav style={{ 
        padding: '20px', 
        borderBottom: '2px solid #ccc',
        marginBottom: '20px',
        display: 'flex',
        gap: '20px',
        justifyContent: 'center'
      }}>
        <Link to="/" style={{ textDecoration: 'none', color: '#646cff' }}>Home</Link>
        <Link to="/about" style={{ textDecoration: 'none', color: '#646cff' }}>About</Link>
        { !isLoggedIn && <Link to="/login" style={{ textDecoration: 'none', color: '#646cff' }}>Login</Link>}
        { !isLoggedIn &&  <Link to="/register" style={{ textDecoration: 'none', color: '#646cff' }}>Register</Link>}
        <Link to="/contact" style={{ textDecoration: 'none', color: '#646cff' }}>Contact</Link>
        { isLoggedIn && <Link to="/dashboard" style={{ textDecoration: 'none', color: '#646cff' }}>Dashboard</Link>}
        { isLoggedIn && <Link to="/account"  style={{ textDecoration: 'none', color: '#646cff' }}>Account</Link>}
        { isLoggedIn && <Link to="/notes" style={{ textDecoration: 'none', color: '#646cff' }}>Notes</Link>}
        { isLoggedIn && <Link to="/add-note" style={{ textDecoration: 'none', color: '#646cff' }}>Add Note</Link>}
        { isLoggedIn && <Link to="/login" style={{ textDecoration: 'none', color: '#646cff' }} onClick={() => {
          localStorage.removeItem("token"); 
          dispatch(logout()); 
        }}>Logout</Link>}
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/dashboard" element={
          <PrivateRoute> {/* HOC */}
            <Dashboard />
          </PrivateRoute>
        }/>
        <Route path="/account" element={
          <PrivateRoute>
            <Account/>
          </PrivateRoute>
        } />
        <Route path="/notes" element={
          <PrivateRoute>
            <NotesList />
          </PrivateRoute>
        } />
        <Route path="/add-note" element={
          <PrivateRoute>
            <NotesForm />
          </PrivateRoute>
        } />
      </Routes>
    </>
  )
}

export default App
