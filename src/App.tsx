import { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Banner from './components/Banner';
import ModuleCarousel from './components/ModuleCarousel';
import CursoTab from './components/CursoTab';
import ProdutosTab from './components/ProdutosTab';
import PerfilTab from './components/PerfilTab';
import LessonsPage from './components/LessonsPage';
import PaymentNotice from './components/PaymentNotice';
import { getLessonsByModuleId } from './data/lessonsData';

function App() {
  const [activeTab, setActiveTab] = useState('curso');
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [userEmail, setUserEmail] = useState(() => {
    return localStorage.getItem('userEmail') || 'usuario@exemplo.com';
  });
  const [userName, setUserName] = useState(() => {
    return localStorage.getItem('userName') || 'Usuario';
  });
  const [userAvatar, setUserAvatar] = useState(() => {
    return localStorage.getItem('userAvatar') || '';
  });
  const [selectedModuleId, setSelectedModuleId] = useState<number | null>(null);
  const [produtos] = useState(undefined);
  const [showNotification, setShowNotification] = useState(false);
  const [currentMessage, setCurrentMessage] = useState(0);
  const [notificationShown, setNotificationShown] = useState(false);

  const modules = [
    {
      id: 1,
      title: 'Módulo 1',
      imageUrl: 'https://i.imgur.com/c16DZp7.png',
    },
    {
      id: 2,
      title: 'Módulo 2',
      imageUrl: 'https://i.imgur.com/5xVypbT.png',
    },
    {
      id: 3,
      title: 'Módulo 3',
      imageUrl: 'https://i.imgur.com/qI14nIZ.png',
    },
    {
      id: 4,
      title: 'Módulo 4',
      imageUrl: 'https://i.imgur.com/CNW3hQO.png',
    },
    {
      id: 5,
      title: 'Módulo 5',
      imageUrl: 'https://i.imgur.com/5UP649f.png',
    },
    {
      id: 6,
      title: 'Módulo 6',
      imageUrl: 'https://i.imgur.com/fg91n5i.png',
    },
    {
      id: 7,
      title: 'Módulo 7',
      imageUrl: 'https://i.imgur.com/jFQvkcA.png',
    },
    {
      id: 8,
      title: 'Módulo 8',
      imageUrl: 'https://i.imgur.com/CVDdOob.png',
    },
    {
      id: 9,
      title: 'Módulo 9',
      imageUrl: 'https://i.imgur.com/mMlQggX.png',
    },
    {
      id: 10,
      title: 'Módulo 10',
      imageUrl: 'https://i.imgur.com/2uZtOiX.png',
    },
    {
      id: 11,
      title: 'Módulo 11',
      imageUrl: 'https://i.imgur.com/ruBqnSf.png',
    },
    {
      id: 12,
      title: 'Módulo 12',
      imageUrl: 'https://i.imgur.com/ADwPgmo.png',
    },
    {
      id: 13,
      title: 'Módulo 13',
      imageUrl: 'https://i.imgur.com/QcVQKuA.png',
    },
    ];

  const bgColor = isDarkMode ? 'bg-black' : 'bg-gray-50';
  const mainBgColor = isDarkMode ? 'bg-black' : 'bg-white';

  const handleLogout = () => {
    setUserEmail('usuario@exemplo.com');
    setUserName('Usuario');
    setUserAvatar('');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userName');
    localStorage.removeItem('userAvatar');
  };

  useEffect(() => {
    if (activeTab !== 'curso') {
      return;
    }

    if (notificationShown) {
      return;
    }

    setShowNotification(true);
    setNotificationShown(true);

    const notificationTimer = setTimeout(() => {
      setShowNotification(false);
    }, 6000);

    return () => {
      clearTimeout(notificationTimer);
    };
  }, [activeTab, notificationShown]);

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderContent = () => {
    if (selectedModuleId !== null) {
      const module = modules.find((m) => m.id === selectedModuleId);
      const lessons = getLessonsByModuleId(selectedModuleId);
      return (
        <LessonsPage
          moduleTitle={module?.title || ''}
          lessons={lessons}
          onBack={() => setSelectedModuleId(null)}
        />
      );
    }

    switch (activeTab) {
      case 'curso':
        return <CursoTab modules={modules} onModuleSelect={setSelectedModuleId} isDarkMode={isDarkMode} />;
      case 'produtos':
        return <ProdutosTab produtos={produtos} />;
      case 'perfil':
        return <PerfilTab userEmail={userEmail} userName={userName} userAvatar={userAvatar} setUserAvatar={setUserAvatar} setUserName={setUserName} />;
      default:
        return <CursoTab modules={modules} onModuleSelect={setSelectedModuleId} isDarkMode={isDarkMode} />;
    }
  };

  const notificationMessages = [
    'Bem-vindo! Explore nossos cursos e transforme sua criatividade em arte.',
    'Novos modulos disponiveis! Continue sua jornada de aprendizado.',
    'Dica: Pratique regularmente para dominar as tecnicas de croche.',
    'Sua dedicacao e o segredo do sucesso. Continue aprendendo!',
    'Compartilhe suas criacoes conosco! Estamos ansiosos para ver seu progresso.',
  ];

  const handleCloseNotification = () => {
    setShowNotification(false);
  };

  return (
    <div className={`min-h-screen ${mainBgColor}`}>
      <Sidebar
        activeTab={activeTab}
        onTabChange={handleTabChange}
        isCollapsed={isCollapsed}
        onCollapse={setIsCollapsed}
        isDarkMode={isDarkMode}
        onThemeChange={setIsDarkMode}
        onLogout={handleLogout}
        userEmail={userEmail}
        userName={userName}
        userAvatar={userAvatar}
      />

      <main className={`transition-all duration-300 ${isCollapsed ? 'lg:ml-20' : 'lg:ml-64'} min-h-screen ${bgColor} pt-16 lg:pt-0`}>
        {activeTab === 'curso' && selectedModuleId === null && <Banner isCollapsed={isCollapsed} />}

        {selectedModuleId === null && (
          <div className="p-6 lg:p-12">
            <div className="max-w-7xl mx-auto">
              {renderContent()}
              {activeTab === 'curso' && <PaymentNotice isDarkMode={isDarkMode} />}
            </div>
          </div>
        )}

        {selectedModuleId !== null && renderContent()}
      </main>

    </div>
  );
}

export default App;
