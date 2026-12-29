import { BrowserRouter, Navigate, Route, Routes } from 'react-router';
import AuthContextProvider from './contexts/authContext';
import Header from './components/SiteHeader';
import LoginPage from './pages/loginPage';
import ProfilePage from './pages/profilePage';
import SignupPage from './pages/signupPage';
import StartPage from './pages/startPage';
import TasksPage from './pages/tasksPage';
import ProtectedRoutes from './protectedRoutes';
import './App.css';

const App = () => (
  <BrowserRouter>
    <AuthContextProvider>
      <Header />

      <Routes>
        <Route path="/" element={<StartPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route element={<ProtectedRoutes />}>
          <Route path="/tasks" element={<TasksPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AuthContextProvider>
  </BrowserRouter>
);

export default App;
