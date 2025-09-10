import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase';
import logo from '../assets/logo.png';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate('/dashboard');
    } catch (err) {
      setError('Erreur de connexion');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-200">
      <div className="flex items-center w-full max-w-4xl">
        <div className="w-1/2 p-8 text-center">
          <img src={logo} alt="SlideGest Logo" className="mx-auto w-32 mb-4" />
          <p className="text-gray-600 mt-2">Avec SlideGest, contrôlez vos présentations d’un simple geste, sans contact et avec fluidité.</p>
        </div>
        <div className="w-1/2 bg-white p-6 rounded-lg shadow-lg">
          <h2 className="text-xl font-semibold text-center mb-4">Se connecter</h2>
          {error && <p className="text-red-500 text-center">{error}</p>}
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-2 border rounded-md"
              placeholder="Adresse e-mail"
            />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-2 border rounded-md"
              placeholder="Mot de passe"
            />
            <button type="submit" className="w-full bg-blue-800 text-white p-2 rounded-md">
              Se connecter
            </button>
            <p className="text-center text-sm text-gray-500">Mot de passe oublié ?</p>
            <Link to="/signin" className="w-full bg-blue-500 text-white p-2 rounded-md block text-center">
              Créer un compte
            </Link>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;