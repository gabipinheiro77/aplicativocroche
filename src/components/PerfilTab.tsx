import { User, Mail, Calendar, Lock, CreditCard } from 'lucide-react';
import { useState } from 'react';

interface PerfilTabProps {
  userEmail: string;
  userName: string;
  userAvatar: string;
  setUserAvatar: (avatar: string) => void;
  setUserName: (name: string) => void;
}

export default function PerfilTab({ userEmail, userName, userAvatar, setUserAvatar, setUserName }: PerfilTabProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [showPasswordChange, setShowPasswordChange] = useState(false);
  const [profileImage, setProfileImage] = useState<string | null>(userAvatar || null);
  const [formData, setFormData] = useState({
    name: userName,
    email: userEmail,
    instagram: 'Instagram não informado',
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    if (profileImage) {
      setUserAvatar(profileImage);
      localStorage.setItem('userAvatar', profileImage);
    }
    setUserName(formData.name);
    localStorage.setItem('userName', formData.name);
    setIsEditing(false);
    setShowPasswordChange(false);
  };

  return (
    <div>
      <div className="flex items-center gap-3 mb-8">
        <User className="text-yellow-500" size={32} />
        <h1 className="text-3xl lg:text-4xl font-anton font-bold text-white uppercase tracking-wider">
          Perfil
        </h1>
      </div>

      <p className="text-gray-400 mb-8">Gerencie suas informações pessoais</p>

      <div className="max-w-4xl bg-gray-900 rounded-lg overflow-hidden">
        <div className="h-32 bg-gradient-to-r from-purple-600 to-purple-700"></div>

        <div className="px-6 lg:px-8 pb-8">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between -mt-16 mb-6">
            <div className="flex items-end gap-4 mb-4 lg:mb-0">
              <div className="relative">
                {profileImage ? (
                  <img
                    src={profileImage}
                    alt="Profile"
                    className="w-32 h-32 rounded-full border-4 border-gray-900 object-cover"
                  />
                ) : (
                  <div className="w-32 h-32 rounded-full border-4 border-gray-900 bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center">
                    <User size={48} className="text-gray-400" />
                  </div>
                )}
                {isEditing && (
                  <label className="absolute bottom-0 right-0 bg-purple-600 hover:bg-purple-700 text-white p-2 rounded-full cursor-pointer transition-colors">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                    <User size={16} />
                  </label>
                )}
              </div>
            </div>

            {!isEditing && (
              <button
                onClick={() => setIsEditing(true)}
                className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg transition-colors flex items-center gap-2"
              >
                <CreditCard size={18} />
                Editar
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <label className="text-gray-400 text-sm mb-2 block">Nome Completo</label>
              {isEditing ? (
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-black border border-gray-700 text-white px-4 py-3 rounded-lg focus:outline-none focus:border-purple-600"
                />
              ) : (
                <div className="bg-black px-4 py-3 rounded-lg">
                  <p className="text-white">{formData.name}</p>
                </div>
              )}
            </div>

            <div>
              <label className="text-gray-400 text-sm mb-2 block">Instagram</label>
              {isEditing ? (
                <input
                  type="text"
                  value={formData.instagram}
                  onChange={(e) => setFormData({ ...formData, instagram: e.target.value })}
                  className="w-full bg-black border border-gray-700 text-white px-4 py-3 rounded-lg focus:outline-none focus:border-purple-600"
                />
              ) : (
                <div className="bg-black px-4 py-3 rounded-lg">
                  <p className="text-gray-400">{formData.instagram}</p>
                </div>
              )}
            </div>

            <div className="lg:col-span-2">
              <label className="text-gray-400 text-sm mb-2 block flex items-center gap-2">
                <Mail size={16} />
                E-mail
              </label>
              <div className="bg-black px-4 py-3 rounded-lg">
                <p className="text-white">{formData.email}</p>
              </div>
            </div>

            <div className="lg:col-span-2">
              <label className="text-gray-400 text-sm mb-2 block flex items-center gap-2">
                <Calendar size={16} />
                membro desde
              </label>
              <div className="bg-black px-4 py-3 rounded-lg">
                <p className="text-white">11 de outubro de 2025</p>
              </div>
            </div>

            <div className="lg:col-span-2">
              <label className="text-gray-400 text-sm mb-2 block">Status</label>
              <div className="bg-black px-4 py-3 rounded-lg">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-900 text-green-300">
                  Ativo
                </span>
              </div>
            </div>
          </div>

          {isEditing && (
            <div className="mt-8 pt-6 border-t border-gray-800">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Lock size={20} className="text-gray-400" />
                  <h3 className="text-white font-bold text-lg">Alterar Senha</h3>
                </div>
                <button
                  onClick={() => setShowPasswordChange(!showPasswordChange)}
                  className="text-purple-600 hover:text-purple-400 text-sm transition-colors"
                >
                  {showPasswordChange ? 'Cancelar' : 'Alterar Senha'}
                </button>
              </div>

              {showPasswordChange && (
                <div className="space-y-4">
                  <input
                    type="password"
                    placeholder="Senha Atual"
                    value={formData.currentPassword}
                    onChange={(e) => setFormData({ ...formData, currentPassword: e.target.value })}
                    className="w-full bg-black border border-gray-700 text-white px-4 py-3 rounded-lg focus:outline-none focus:border-purple-600"
                  />
                  <input
                    type="password"
                    placeholder="Nova Senha"
                    value={formData.newPassword}
                    onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
                    className="w-full bg-black border border-gray-700 text-white px-4 py-3 rounded-lg focus:outline-none focus:border-purple-600"
                  />
                  <input
                    type="password"
                    placeholder="Confirmar Nova Senha"
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    className="w-full bg-black border border-gray-700 text-white px-4 py-3 rounded-lg focus:outline-none focus:border-purple-600"
                  />
                </div>
              )}
            </div>
          )}

          {isEditing && (
            <div className="flex gap-4 mt-6">
              <button
                onClick={handleSave}
                className="flex-1 bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-lg transition-colors font-medium"
              >
                Salvar Alterações
              </button>
              <button
                onClick={() => {
                  setIsEditing(false);
                  setShowPasswordChange(false);
                }}
                className="flex-1 bg-gray-700 hover:bg-gray-600 text-white py-3 rounded-lg transition-colors font-medium"
              >
                Cancelar
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
