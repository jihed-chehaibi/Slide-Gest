import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase';
import logo from '../assets/logo.png';
import heroImage from '../assets/presentation.png';
import leftRight from '../assets/droiteleft.png';
import Zoom from '../assets/zoom.png';
import lancer from '../assets/demare.png';
import Plus from '../assets/volume.png';

function Dashboard() {
  const [showMenu, setShowMenu] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/login');
    } catch (err) {
      console.error('Erreur de déconnexion:', err);
    }
  };

  const handleNavigate = (path) => {
    setShowMenu(false); // Ferme le menu après navigation
    navigate(path);
  };

  const handleStart = () => {
    navigate('/import-presentation');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-100 to-blue-500 p-6">
      <header className="flex justify-between items-center p-4 bg-white bg-opacity-80 rounded-lg shadow-md">
        <div className="flex items-center">
          <img src={logo} alt="SlideGest Logo" className="w-12 mr-10" />
        </div>
        <nav className="flex-1 flex justify-center space-x-8">
          <a href="/dashboard" className="text-gray-800 font-semibold hover:text-blue-600">Accueil</a>
          <a href="#" className="text-gray-800 font-semibold hover:text-blue-600">À propos</a>
          <a href="#" className="text-gray-800 font-semibold hover:text-blue-600">Contact</a>
        </nav>
        <div className="relative flex space-x-4">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 focus:outline-none"
          >
            Mon Compte
          </button>
          {showMenu && (
            <div className="absolute right-20 mt-10 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-10 transition-opacity duration-200">
              <button
                onClick={() => handleNavigate('/personal-info')}
                className="w-full text-left py-2 px-4 text-gray-700 hover:bg-gray-100 rounded-t-md"
              >
                Informations Personnelles
              </button>
              <button
                onClick={() => handleNavigate('/presentations')}
                className="w-full text-left py-2 px-4 text-gray-700 hover:bg-gray-100 rounded-b-md"
              >
                mes Présentations
              </button>
            </div>
          )}
          <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600">Déconnexion</button>
        </div>
      </header>
      <main className="mt-8">
        <div className="flex flex-col md:flex-row items-center justify-between bg-gradient-to-r from-blue-700 to-purple-700 rounded-xl p-8 shadow-lg">
          <div className="md:w-1/2 text-left">
            <h1 className="text-4xl font-bold text-white mb-4">Bienvenue sur <span className="text-yellow-300">SlideGest</span></h1>
            <p className="text-white text-lg mb-6">Contrôlez vos diapositives d'un simple geste, sans avoir besoin de télécommandes ou de clics Simplifiez vos présentations, gagnez en fluidité et impressionnez votre audience grâce à une technologie innovante et intuitive.</p>
            <button onClick={handleStart} className="bg-yellow-400 text-gray-900 font-semibold px-6 py-3 rounded-full hover:bg-yellow-500 transition">
              Commencer <span className="ml-2">➡️</span>
            </button>
          </div>
          <div className="md:w-1/2 mt-6 md:mt-0 flex justify-center">
            <img src={heroImage} alt="SlideGest Demo" className="w-80 md:w-[28rem] rounded-lg shadow-xl" loading="lazy" />
          </div>
        </div>
        <section className="mt-12 bg-white p-10 rounded-lg shadow-md">
          <h2 className="text-3xl font-bold text-blue-700 text-center mb-10">Types Des Gestes</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div><img src={leftRight} alt="Gauche / Droite" className="mx-auto mb-4 w-30" loading="lazy" /><p className="font-bold text-gray-800">Gauche / Droite</p><p className="text-gray-600 text-sm">Glisser vers la gauche ou droite pour changer de diapositive.</p></div>
            <div><img src={Zoom} alt="Zoom In / Zoom Out" className="mx-auto mb-4 w-30" loading="lazy" /><p className="font-bold text-gray-800">Zoom In / Zoom Out</p><p className="text-gray-600 text-sm">Zoomer sur des parties de la diapositive.</p></div>
            <div><img src={lancer} alt="Démarrer / Arrêter Vidéo" className="mx-auto mb-4 w-30" loading="lazy" /><p className="font-bold text-gray-800">Démarrer / Arrêter Vidéo</p><p className="text-gray-600 text-sm">Lever la main pour démarrer/arrêter la présentation.</p></div>
            <div><img src={Plus} alt="Plus / Moins Son" className="mx-auto mb-4 w-30" loading="lazy" /><p className="font-bold text-gray-800">Plus / Moins Son</p><p className="text-gray-600 text-sm">Contrôler le volume.</p></div>
          </div>
        </section>
        <section className="mt-12 bg-white bg-opacity-80 p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold text-blue-800 mb-4 text-center">Types de Logiciels</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center"><img src="https://upload.wikimedia.org/wikipedia/commons/0/0d/Microsoft_Office_PowerPoint_%282019%E2%80%93present%29.svg" alt="Microsoft PowerPoint" className="mx-auto mb-2 w-20 h-20" loading="lazy" /><p className="text-blue-600 font-medium">Microsoft PowerPoint</p><p className="text-gray-600 text-sm">Présentations classiques et pro</p></div>
            <div className="text-center"><img src="https://brandlogos.net/wp-content/uploads/2021/10/google-slides-logo-300x300.png" alt="Google Slides" className="mx-auto mb-2 w-20 h-20" loading="lazy" /><p className="text-blue-600 font-medium">Google Slides</p><p className="text-gray-600 text-sm">Outil de présentation en ligne</p></div>
            <div className="text-center"><img src="https://vectorseek.com/wp-content/uploads/2025/07/canva-ai-Logo-PNG-SVG-Vector-01.png" alt="Canva" className="mx-auto mb-2 w-20 h-20" loading="lazy" /><p className="text-blue-600 font-medium">Canva</p><p className="text-gray-600 text-sm">Création simple et design</p></div>
            <div className="text-center"><img src="https://www.icons101.com/icon_png/size_512/id_80095/Prezi.png" alt="Prezi" className="mx-auto mb-2 w-20 h-20" loading="lazy" /><p className="text-blue-600 font-medium">Prezi</p><p className="text-gray-600 text-sm">Présentations dynamiques</p></div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;