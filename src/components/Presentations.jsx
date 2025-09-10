import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth, db } from '../firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';
import logo from '../assets/logo.png';

function Presentations() {
  const [presentations, setPresentations] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPresentations = async () => {
      const user = auth.currentUser;
      if (user) {
        const q = query(collection(db, 'presentations'), where('userId', '==', user.uid));
        const querySnapshot = await getDocs(q);
        const presentationList = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setPresentations(presentationList);
      }
    };
    fetchPresentations();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-2xl bg-white rounded-lg shadow-xl p-8">
        <div className="flex items-center justify-center mb-6">
          <img src={logo} alt="SlideGest Logo" className="w-16 mr-2" />
          <h1 className="text-3xl font-bold text-blue-800">SlideGest</h1>
        </div>
        <h2 className="text-2xl font-semibold text-blue-800 text-center mb-6">Mes Présentations</h2>
        <div className="space-y-4">
          {presentations.length === 0 ? (
            <p className="text-gray-600 text-center">Aucune présentation pour l'instant.</p>
          ) : (
            presentations.map((pres) => (
              <div key={pres.id} className="bg-gray-50 p-4 rounded-md flex justify-between items-center">
                <div>
                  <p className="text-gray-900 font-medium">{pres.title}</p>
                  <p className="text-gray-600 text-sm">{new Date(pres.uploadedAt).toLocaleDateString()}</p>
                </div>
                <button
                  onClick={() => navigate(`/preview/${pres.id}`)}
                  className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition duration-200"
                >
                  Prévisualiser
                </button>
              </div>
            ))
          )}
          <button
            onClick={() => navigate('/import-presentation')}
            className="w-full bg-blue-500 text-white px-6 py-2 rounded-md hover:bg-blue-600 transition duration-200 mt-4"
          >
            Importer une nouvelle présentation
          </button>
          <button
            onClick={() => navigate('/dashboard')}
            className="w-full bg-gray-500 text-white px-6 py-2 rounded-md hover:bg-gray-600 transition duration-200 mt-2"
          >
            Retour
          </button>
        </div>
      </div>
    </div>
  );
}

export default Presentations;