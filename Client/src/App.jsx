import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import UserStories from "./pages/UserStories";
import Tasks from "./pages/Task";
import AdminDashboard from "./pages/AdminDashboard";
import ManagerDashboard from "./pages/ManagerDashboard";
import AllTasks from "./pages/AllTasks";
import { ToastContainer } from "react-toastify";
import Auth from "./pages/Auth";
import SignUp from "./components/SignUp";

function AppContent() {
  const location = useLocation();
  
  // Define auth routes where navbar should be hidden
  const authRoutes = ['/login', '/signup'];
  const shouldShowNavbar = !authRoutes.includes(location.pathname);

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
      {shouldShowNavbar && <Navbar />}
      <div className={shouldShowNavbar ? "p-4" : ""}>
        <Routes>
          <Route path="/login" element={<Auth />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/" element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          } />
          <Route path="/admin" element={
            <ProtectedRoute requiredRole="Admin">
              <AdminDashboard />
            </ProtectedRoute>
          } />
          <Route path="/admin/tasks" element={
            <ProtectedRoute requiredRole="Admin">
              <AllTasks />
            </ProtectedRoute>
          } />
          <Route path="/manager" element={
            <ProtectedRoute requiredRole="ProjectManager">
              <ManagerDashboard />
            </ProtectedRoute>
          } />
          <Route path="/projects" element={
            <ProtectedRoute>
              <Projects />
            </ProtectedRoute>
          } />
          <Route path="/projects/:id/stories" element={
            <ProtectedRoute>
              <UserStories />
            </ProtectedRoute>
          } />
          <Route path="/project/:projectId/tasks" element={
            <ProtectedRoute>
              <Tasks />
            </ProtectedRoute>
          } />
        </Routes>
      </div>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
