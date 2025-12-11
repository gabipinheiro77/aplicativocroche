import { Home, BookOpen, User, LogOut, Menu, X, ChevronLeft, Sun } from 'lucide-react';
import { useState } from 'react';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  isCollapsed: boolean;
  onCollapse: (collapsed: boolean) => void;
  isDarkMode: boolean;
  onThemeChange: (isDark: boolean) => void;
  onLogout: () => void;
  userEmail: string;
  userName: string;
  userAvatar: string;
}

export default function Sidebar({ activeTab, onTabChange, isCollapsed, onCollapse, isDarkMode, onThemeChange, onLogout, userEmail, userName, userAvatar }: SidebarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const menuItems = [
    { id: 'curso', label: 'Curso', icon: BookOpen },
    { id: 'produtos', label: 'Produtos', icon: BookOpen },
    { id: 'perfil', label: 'Perfil', icon: User },
  ];

  const bgColor = isDarkMode ? 'bg-black' : 'bg-white';
  const borderColor = isDarkMode ? 'border-gray-800' : 'border-gray-200';
  const textPrimary = isDarkMode ? 'text-white' : 'text-black';
  const textSecondary = isDarkMode ? 'text-gray-400' : 'text-gray-600';
  const hoverBg = isDarkMode ? 'hover:bg-gray-900' : 'hover:bg-gray-100';
  const activeBg = 'bg-purple-600 text-white';

  return (
    <>
      <aside
        className={`fixed left-0 top-0 h-full ${bgColor} border-r ${borderColor} flex flex-col transition-all duration-300 z-40 hidden lg:flex ${
          isCollapsed ? 'w-20' : 'w-64'
        }`}
      >
        <div className={`p-4 border-b ${borderColor} flex items-center justify-between`}>
          {!isCollapsed && (
            <img
              src="https://i.imgur.com/qixVQTP.png"
              alt="Network Pro"
              className="w-32 h-auto"
            />
          )}
          <button
            onClick={() => onCollapse(!isCollapsed)}
            className={`${textSecondary} hover:text-purple-600 transition-colors p-1`}
          >
            <ChevronLeft size={20} className={`transition-transform ${isCollapsed ? 'rotate-180' : ''}`} />
          </button>
        </div>

        <div className={`p-4 border-b ${borderColor}`}>
          <div className="flex items-center gap-3">
            {userAvatar ? (
              <img
                src={userAvatar}
                alt={userName}
                className="w-10 h-10 rounded-full object-cover flex-shrink-0"
              />
            ) : (
              <div className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center flex-shrink-0">
                <User size={20} className="text-white" />
              </div>
            )}
            {!isCollapsed && (
              <div className="flex-1 min-w-0">
                <p className={`${textPrimary} text-sm font-medium truncate`}>{userName || 'Usuário'}</p>
                <p className={`${textSecondary} text-xs truncate`}>{userEmail}</p>
              </div>
            )}
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onTabChange(item.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  activeTab === item.id
                    ? activeBg
                    : `${textSecondary} ${hoverBg}`
                }`}
                title={isCollapsed ? item.label : ''}
              >
                <Icon size={20} className="flex-shrink-0" />
                {!isCollapsed && <span className="text-sm font-medium">{item.label}</span>}
              </button>
            );
          })}
        </nav>

        <div className={`p-4 border-t ${borderColor} space-y-2`}>
          <button
            onClick={() => onThemeChange(!isDarkMode)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${textSecondary} ${hoverBg}`}
            title={isCollapsed ? 'Modo claro/escuro' : ''}
          >
            <Sun size={20} className="flex-shrink-0" />
            {!isCollapsed && <span className="text-sm font-medium">Modo Claro</span>}
          </button>
          <button
            onClick={onLogout}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${textSecondary} ${hoverBg}`}
            title={isCollapsed ? 'Sair' : ''}
          >
            <LogOut size={20} className="flex-shrink-0" />
            {!isCollapsed && <span className="text-sm font-medium">Sair</span>}
          </button>
        </div>
      </aside>

      <nav className="lg:hidden fixed top-0 left-0 right-0 bg-black border-b border-gray-800 flex items-center justify-between px-4 py-4 z-40">
        <img src="https://i.imgur.com/qixVQTP.png" alt="Network Pro" className="h-10 w-auto" />
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 text-white"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {isMobileMenuOpen && (
        <>
          <div
            className="lg:hidden fixed top-16 left-0 right-0 bottom-0 bg-black/80 z-30"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="lg:hidden fixed top-16 left-0 right-0 bottom-0 bg-black z-40 flex flex-col">
            <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
              {menuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      onTabChange(item.id);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      activeTab === item.id
                        ? 'bg-purple-600 text-white'
                        : 'text-gray-400 hover:bg-gray-900 hover:text-white'
                    }`}
                  >
                    <Icon size={20} />
                    <span className="text-sm font-medium">{item.label}</span>
                  </button>
                );
              })}
            </nav>
            <div className="p-4 border-t border-gray-800">
              <button
                onClick={() => {
                  onLogout();
                  setIsMobileMenuOpen(false);
                }}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-gray-400 hover:bg-gray-900 hover:text-white"
              >
                <LogOut size={20} />
                <span className="text-sm font-medium">Sair</span>
              </button>
            </div>
          </div>
        </>
      )}
    </>
  );
}
