import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { lazy, Suspense, useEffect } from "react";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";
import { ProjectsProvider } from "./context/ProjectsContext";
import { SkillsProvider } from "./context/SkillsContext";
import { CertificationsProvider } from "./context/CertificationsContext";
import { TimelineProvider } from "./context/TimelineContext";
import { TechnologiesProvider } from "./context/TechnologiesContext";
import Home from "./pages/Home";

const About = lazy(() => import("./pages/About"));
const Admin = lazy(() => import("./pages/Admin"));
const AdminLogin = lazy(() => import("./pages/AdminLogin"));
const Contact = lazy(() => import("./pages/Contact"));
const LegalNotices = lazy(() => import("./pages/LegalNotices"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Projects = lazy(() => import("./pages/Projects"));
const Skills = lazy(() => import("./pages/Skills"));
const Timeline = lazy(() => import("./pages/Timeline"));

function ScrollToHash() {
  const { hash, pathname } = useLocation();

  useEffect(() => {
    if (!hash) return;

    const frame = window.requestAnimationFrame(() => {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [hash, pathname]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollToHash />
      <AuthProvider>
        <ProjectsProvider>
          <SkillsProvider>
            <TimelineProvider>
              <CertificationsProvider>
                <TechnologiesProvider>
                  <Routes>
                    {/* Pages publiques : header + footer communs */}
                    <Route element={<Layout />}>
                      <Route index element={<Home />} />
                      <Route
                        path="a-propos"
                        element={
                          <Suspense fallback={null}>
                            <About />
                          </Suspense>
                        }
                      />
                      <Route
                        path="projets"
                        element={
                          <Suspense fallback={null}>
                            <Projects />
                          </Suspense>
                        }
                      />
                      <Route
                        path="competences"
                        element={
                          <Suspense fallback={null}>
                            <Skills />
                          </Suspense>
                        }
                      />
                      <Route
                        path="parcours"
                        element={
                          <Suspense fallback={null}>
                            <Timeline />
                          </Suspense>
                        }
                      />
                      <Route
                        path="contact"
                        element={
                          <Suspense fallback={null}>
                            <Contact />
                          </Suspense>
                        }
                      />
                      <Route
                        path="mentions-legales"
                        element={
                          <Suspense fallback={null}>
                            <LegalNotices />
                          </Suspense>
                        }
                      />
                      <Route
                        path="*"
                        element={
                          <Suspense fallback={null}>
                            <NotFound />
                          </Suspense>
                        }
                      />
                    </Route>

                    {/* Administration */}
                    <Route
                      path="/admin/login"
                      element={
                        <Suspense fallback={null}>
                          <AdminLogin />
                        </Suspense>
                      }
                    />
                    <Route element={<ProtectedRoute />}>
                      <Route
                        path="/admin"
                        element={
                          <Suspense fallback={null}>
                            <Admin />
                          </Suspense>
                        }
                      />
                    </Route>
                  </Routes>
                </TechnologiesProvider>
              </CertificationsProvider>
            </TimelineProvider>
          </SkillsProvider>
        </ProjectsProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
