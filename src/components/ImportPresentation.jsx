import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth, db } from '../firebase';
import { collection, addDoc } from 'firebase/firestore';
import logo from '../assets/logo.png';

function ImportPresentation() {
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    const validTypes = ['application/pdf', 'application/vnd.ms-powerpoint', 'application/vnd.openxmlformats-officedocument.presentationml.presentation'];
    if (selectedFile && !validTypes.includes(selectedFile.type)) {
      setError('Seuls les fichiers PDF, PPT et PPTX sont acceptés.');
      setFile(null);
      return;
    }
    setFile(selectedFile);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file || !title) {
      setError('Veuillez entrer un titre et sélectionner un fichier.');
      return;
    }

    try {
      const user = auth.currentUser;
      if (user) {
        const presentationRef = await addDoc(collection(db, 'presentations'), {
          userId: user.uid,
          title,
          fileName: file.name,
          uploadedAt: new Date().toISOString(),
          fileType: file.type,
        });
        setError('');
        navigate('/presentations');
      }
    } catch (err) {
      setError('Erreur lors de l\'importation : ' + err.message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-lg shadow-xl p-8">
        <div className="flex items-center justify-center mb-6">
          <img src={logo} alt="SlideGest Logo" className="w-16 mr-2" />
          <h1 className="text-3xl font-bold text-blue-800">SlideGest</h1>
        </div>
        <h2 className="text-2xl font-semibold text-blue-800 text-center mb-6">Importer une Présentation</h2>
        {error && <p className="text-red-500 text-center mb-4">{error}</p>}
        <form onSubmit={handleSubmit} className="space-y-6">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Titre de la présentation"
            className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="file"
            accept=".pdf,.ppt,.pptx"
            onChange={handleFileChange}
            className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="w-full bg-blue-500 text-white px-6 py-2 rounded-md hover:bg-blue-600 transition duration-200"
          >
            Importer
          </button>
          <button
            onClick={() => navigate('/dashboard')}
            className="w-full bg-gray-500 text-white px-6 py-2 rounded-md hover:bg-gray-600 transition duration-200 mt-2"
          >
            Retour
          </button>
        </form>
      </div>
    </div>
  );
}

export default ImportPresentation;