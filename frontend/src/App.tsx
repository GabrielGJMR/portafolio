import { Navigate, Route, Routes } from 'react-router-dom'
import { PublicLayout } from './components/layout/PublicLayout'
import { About } from './pages/About'
import { AdminLayout } from './pages/admin/AdminLayout'
import { AdminLogin } from './pages/admin/AdminLogin'
import { AdminMessages } from './pages/admin/AdminMessages'
import { AdminProjectForm } from './pages/admin/AdminProjectForm'
import { AdminProjects } from './pages/admin/AdminProjects'
import { AdminProjectUpdates } from './pages/admin/AdminProjectUpdates'
import { AdminSiteConfig } from './pages/admin/AdminSiteConfig'
import { RequireAdmin } from './pages/admin/RequireAdmin'
import { Contact } from './pages/Contact'
import { Home } from './pages/Home'
import { ProjectDetail } from './pages/ProjectDetail'
import { Projects } from './pages/Projects'

function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/sobre-mi" element={<About />} />
        <Route path="/proyectos" element={<Projects />} />
        <Route path="/proyectos/:id" element={<ProjectDetail />} />
        <Route path="/contacto" element={<Contact />} />
      </Route>

      <Route path="/admin/login" element={<AdminLogin />} />
      <Route element={<RequireAdmin />}>
        <Route element={<AdminLayout />}>
          <Route path="/admin" element={<Navigate to="/admin/projects" replace />} />
          <Route path="/admin/projects" element={<AdminProjects />} />
          <Route path="/admin/projects/new" element={<AdminProjectForm />} />
          <Route path="/admin/projects/:id/edit" element={<AdminProjectForm />} />
          <Route path="/admin/projects/:id/updates" element={<AdminProjectUpdates />} />
          <Route path="/admin/site" element={<AdminSiteConfig />} />
          <Route path="/admin/messages" element={<AdminMessages />} />
        </Route>
      </Route>
    </Routes>
  )
}

export default App
