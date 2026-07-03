import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import PokharaPage from './pages/PokharaPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="destinations/pokhara" element={<PokharaPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
