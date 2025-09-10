import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase';
import Login from './components/Login';
import Signin from './components/Signin';
import Dashboard from './components/Dashboard';
import PersonalInfo from './components/PersonalInfo';
import Presentations from './components/Presentations';
import ImportPresentation from './components/ImportPresentation';
import PreviewPresentation from './components/PreviewPresentation';

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return unsubscribe;
  }, []);

  return (
    <Router>
      <Routes>
        <Route path="/login" element={user ? <Navigate to="/dashboard" replace /> : <Login />} />
        <Route path="/signin" element={user ? <Navigate to="/dashboard" replace /> : <Signin />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/personal-info" element={<PersonalInfo />} />
        <Route path="/presentations" element={<Presentations />} />
        <Route path="/import-presentation" element={<ImportPresentation />} />
        <Route path="/preview/:id" element={<PreviewPresentation />} />
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Router>
  );
}

export default App;