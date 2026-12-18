import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { DrawingLessonPage } from './pages/DrawingLessonPage'
import { DrawingPage } from './pages/DrawingPage'
import { CapitalQuizPage } from './pages/CapitalQuizPage'
import { GeographyPage } from './pages/GeographyPage'
import { ShapeQuizPage } from './pages/ShapeQuizPage'
import { HomePage } from './pages/HomePage'
import { LanguagesPage } from './pages/LanguagesPage'
import { SceneBackground } from './scene/SceneBackground'
import { sceneFromPath } from './scene/theme'

function AppRoutes() {
  const { pathname } = useLocation()
  const theme = sceneFromPath(pathname)

  return (
    <>
      <SceneBackground theme={theme} />
      <div className={`app-shell app-shell--${theme}`}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/geography" element={<GeographyPage />} />
          <Route path="/geography/capitals" element={<CapitalQuizPage />} />
          <Route path="/geography/shapes" element={<ShapeQuizPage />} />
          <Route path="/drawing" element={<DrawingPage />} />
          <Route path="/drawing/:drawingId" element={<DrawingLessonPage />} />
          <Route path="/languages" element={<LanguagesPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </>
  )
}

export default function App() {
  return (
    <HashRouter>
      <AppRoutes />
    </HashRouter>
  )
}
