import { Route, Routes } from 'react-router-dom'
import { Layout } from './layouts/Layout'
import { About } from './pages/About'
import { Branches } from './pages/Branches'
import { Contact } from './pages/Contact'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { ServiceDetail } from './pages/ServiceDetail'
import { Services } from './pages/Services'
import { WorkDetail } from './pages/WorkDetail'
import { WorkIndex } from './pages/WorkIndex'

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="services" element={<Services />} />
        <Route path="services/:slug" element={<ServiceDetail />} />
        <Route path="branches" element={<Branches />} />
        <Route path="work" element={<WorkIndex />} />
        <Route path="work/:slug" element={<WorkDetail />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
