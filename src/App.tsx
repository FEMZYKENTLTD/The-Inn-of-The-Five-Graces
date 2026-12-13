import { Routes, Route } from 'react-router-dom'
import { Layout } from './components/Layout'
import { HomePage } from './pages/HomePage'
import { AccommodationsPage } from './pages/AccommodationsPage'
import { AmenitiesPage } from './pages/AmenitiesPage'
import { VisitPage } from './pages/VisitPage'
import { NotFoundPage } from './pages/NotFoundPage'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="accommodations" element={<AccommodationsPage />} />
        <Route path="amenities" element={<AmenitiesPage />} />
        <Route path="visit" element={<VisitPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
