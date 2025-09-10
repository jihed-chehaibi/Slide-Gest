import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth, db } from '../firebase'; // Importez db pour Firestore
import { setDoc, doc } from 'firebase/firestore';
import logo from '../assets/logo.png';
import { Link } from 'react-router-dom';

function Signin() {
  const [prenom, setPrenom] = useState('');
  const [nom, setNom] = useState('');
  const [jour, setJour] = useState('');
  const [mois, setMois] = useState('');
  const [annee, setAnnee] = useState('');
  const [profession, setProfession] = useState('Etudiant');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Sauvegarde des données dans Firestore
      const dateNaissance = `${jour}/${mois}/${annee}`;
      await setDoc(doc(db, 'users', user.uid), {
        prenom,
        nom,
        dateNaissance,
        profession,
        email,
      });

      navigate('/dashboard');
    } catch (err) {
      setError('Erreur d\'inscription: ' + err.message);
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
          <h2 className="text-xl font-semibold text-center mb-4">Créer un compte</h2>
          {error && <p className="text-red-500 text-center">{error}</p>}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex space-x-2">
              <input type="text" value={prenom} onChange={(e) => setPrenom(e.target.value)} placeholder="Prénom" className="w-1/2 p-2 border rounded-md" />
              <input type="text" value={nom} onChange={(e) => setNom(e.target.value)} placeholder="Nom" className="w-1/2 p-2 border rounded-md" />
            </div>
            <div className="flex space-x-2">
              <input type="text" value={jour} onChange={(e) => setJour(e.target.value)} placeholder="Jour" className="w-1/3 p-2 border rounded-md" />
              <input type="text" value={mois} onChange={(e) => setMois(e.target.value)} placeholder="Mois" className="w-1/3 p-2 border rounded-md" />
              <input type="text" value={annee} onChange={(e) => setAnnee(e.target.value)} placeholder="Année" className="w-1/3 p-2 border rounded-md" />
            </div>
            <div className="flex space-x-4">
              <label><input type="radio" value="Etudiant" checked={profession === 'Etudiant'} onChange={(e) => setProfession(e.target.value)} /> Etudiant</label>
              <label><input type="radio" value="Salarie" checked={profession === 'Salarie'} onChange={(e) => setProfession(e.target.value)} /> Salarie</label>
            </div>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="w-full p-2 border rounded-md" />
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Mot de passe" className="w-full p-2 border rounded-md" />
            <button type="submit" className="w-full bg-blue-500 text-white p-2 rounded-md">S'inscrire</button>
            <p className="text-center text-sm text-gray-500">Déjà un compte ? <Link to="/login">Se connecter</Link></p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Signin;