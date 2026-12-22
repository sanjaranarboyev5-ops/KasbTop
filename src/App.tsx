import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppLayout } from './components/AppLayout';
import { GuestOnlyRoute, ProtectedRoute } from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { AiAdvisorPage } from './pages/AiAdvisorPage';
import { CatalogPage } from './pages/CatalogPage';
import { CoursesPage } from './pages/CoursesPage';
import { HomePage } from './pages/HomePage';
import { LoginPage } from './pages/LoginPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { ProfessionDetailPage } from './pages/ProfessionDetailPage';
import { ProfilePage } from './pages/ProfilePage';
import { RegisterPage } from './pages/RegisterPage';
import { ResultPage } from './pages/ResultPage';
import { SimulationPage } from './pages/SimulationPage';
import { StagePlaceholderPage } from './pages/StagePlaceholderPage';
import { TestsPage } from './pages/TestsPage';

export function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* Mehmonlar uchun sahifalar */}
            <Route
              path="/kirish"
              element={
                <GuestOnlyRoute>
                  <LoginPage />
                </GuestOnlyRoute>
              }
            />
            <Route
              path="/royxatdan-otish"
              element={
                <GuestOnlyRoute>
                  <RegisterPage />
                </GuestOnlyRoute>
              }
            />
            <Route path="/maxfiylik" element={<PrivacyPage />} />

            {/* Himoyalangan asosiy platforma */}
            <Route
              element={
                <ProtectedRoute>
                  <AppLayout />
                </ProtectedRoute>
              }
            >
              <Route path="/" element={<HomePage />} />
              <Route path="/kasblar" element={<CatalogPage />} />
              <Route path="/kasblar/:slug" element={<ProfessionDetailPage />} />
              <Route path="/sinov/:slug" element={<SimulationPage />} />
              <Route path="/natija/:attemptId" element={<ResultPage />} />
              <Route path="/testlar" element={<TestsPage />} />
              <Route path="/ai" element={<AiAdvisorPage />} />
              <Route path="/kurslar" element={<CoursesPage />} />
              <Route path="/profil" element={<ProfilePage />} />
              <Route
                path="/admin"
                element={
                  <ProtectedRoute requireAdmin>
                    <StagePlaceholderPage
                      title="Admin panel"
                      stageLabel="6-bosqichda qo'shiladi"
                      description="Haqiqiy statistika, o'quvchilar boshqaruvi, parol tiklash va kontent tahrirlash 6-bosqichda qo'shiladi."
                    />
                  </ProtectedRoute>
                }
              />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
