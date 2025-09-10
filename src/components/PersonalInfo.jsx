import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth, db } from '../firebase';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import logo from '../assets/logo.png';

function PersonalInfo() {
  const [prenom, setPrenom] = useState('');
  const [nom, setNom] = useState('');
  const [dateNaissance, setDateNaissance] = useState('');
  const [profession, setProfession] = useState('Etudiant');
  const [email, setEmail] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUserData = async () => {
      const user = auth.currentUser;
      if (user) {
        const docRef = doc(db, 'users', user.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          setPrenom(data.prenom || '');
          setNom(data.nom || '');
          setDateNaissance(data.dateNaissance || '');
          setProfession(data.profession || 'Etudiant');
          setEmail(data.email || '');
        }
      }
    };
    fetchUserData();
  }, []);

  const handleSave = async () => {
    const user = auth.currentUser;
    if (user) {
      const userDoc = doc(db, 'users', user.uid);
      await updateDoc(userDoc, {
        prenom,
        nom,
        dateNaissance,
        profession,
      });
      setIsEditing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-2xl bg-white rounded-lg shadow-xl p-8">
        <div className="flex items-center justify-center mb-6">
          <img src={logo} alt="SlideGest Logo" className="w-16 mr-2" />
          <h1 className="text-3xl font-bold text-blue-800">SlideGest</h1>
        </div>
        <h2 className="text-2xl font-semibold text-blue-800 text-center mb-6">Informations Personnelles</h2>
        <div className="space-y-6">
          {isEditing ? (
            <div className="space-y-4">
              <input
                type="text"
                value={prenom}
                onChange={(e) => setPrenom(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Prénom"
              />
              <input
                type="text"
                value={nom}
                onChange={(e) => setNom(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Nom"
              />
              <input
                type="text"
                value={dateNaissance}
                onChange={(e) => setDateNaissance(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Date de naissance (jj/mm/aaaa)"
              />
              <select
                value={profession}
                onChange={(e) => setProfession(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="Etudiant">Etudiant</option>
                <option value="Salarie">Salarie</option>
              </select>
              <div className="flex justify-end space-x-4">
                <button
                  onClick={handleSave}
                  className="bg-blue-500 text-white px-6 py-2 rounded-md hover:bg-blue-600 transition duration-200"
                >
                  Sauvegarder
                </button>
                <button
                  onClick={() => setIsEditing(false)}
                  className="bg-gray-500 text-white px-6 py-2 rounded-md hover:bg-gray-600 transition duration-200"
                >
                  Annuler
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-md">
                <p className="text-gray-700 font-medium">Courriel :</p>
                <p className="text-gray-900">{email}</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-md">
                <p className="text-gray-700 font-medium">Prénom :</p>
                <p className="text-gray-900">{prenom}</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-md">
                <p className="text-gray-700 font-medium">Nom :</p>
                <p className="text-gray-900">{nom}</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-md">
                <p className="text-gray-700 font-medium">Date de naissance :</p>
                <p className="text-gray-900">{dateNaissance}</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-md">
                <p className="text-gray-700 font-medium">Profession :</p>
                <p className="text-gray-900">{profession}</p>
              </div>
              <div className="flex justify-center space-x-4 mt-8">
                <button
                  onClick={() => navigate(-1)}
                  className="bg-red-500 text-white px-6 py-2 rounded-md hover:bg-gray-600 transition duration-200"
                >
                  Retour
                </button>
                <button
                  onClick={() => setIsEditing(true)}
                  className="bg-blue-500 text-white px-6 py-2 rounded-md hover:bg-blue-600 transition duration-200"
                >
                  Modifier
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default PersonalInfo;