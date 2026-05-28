import { Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import ContactPage from './pages/ContactPage'
import {
  AboutPage,
  BlogPage,
  CaseStudiesPage,
  PortfolioPage,
  ServicesPage,
} from './pages/DetailPages'
import HomePage from './pages/HomePage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/services" element={<ServicesPage />} />
      <Route path="/portfolio" element={<PortfolioPage />} />
      <Route path="/case-studies" element={<CaseStudiesPage />} />
      <Route path="/blog" element={<BlogPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
