import logo from './logo.svg';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import WelcomePage from '../src/modules/Welcome'
import HomePage from '../src/modules/Home'
import SignUpPage from '../src/modules/Auth/SignUp'
import SignInPage from '../src/modules/Auth/SignIn'
import ChangePwPage from '../src/modules/Auth/ChangePw'
import ForgetPage from '../src/modules/Auth/ForgetPw'
import ProtectedRoute from './ProtectedRoute';
import Payment from '../src/modules/Payments'
import Legal from '../src/modules/Legal'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<WelcomePage />} />
        <Route path="/login" element={<SignInPage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/changePw" element={<ChangePwPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/forgetPg" element={<ForgetPage />} />
        <Route path="/legal" element={<Legal />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <WelcomePage />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
