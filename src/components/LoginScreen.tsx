import { Mail } from 'lucide-react';
import { useState } from 'react';

interface LoginScreenProps {
  onLogin: (email: string, password: string, name?: string, avatar?: string) => void;
}

export default function LoginScreen({ onLogin }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(email, '', name);
  };

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-4">
      <div className="mb-8">
        <img
          src="https://i.imgur.com/qixVQTP.png"
          alt="Network Pro"
          className="w-48 h-auto"
        />
      </div>

      <div className="w-full max-w-md relative">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-600/20 via-purple-600/40 to-purple-600/20 blur-xl rounded-3xl" />

        <div className="relative bg-gradient-to-b from-gray-900 to-gray-950 rounded-3xl p-8 border border-gray-800">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-anton text-white mb-2 uppercase tracking-wider">
              FAZER LOGIN
            </h1>
            <p className="text-gray-400 text-sm">
              Coloque seu email da compra
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="text-gray-400 text-sm font-medium mb-2 block uppercase">
                NOME
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2">
                  <Mail size={20} className="text-gray-400" />
                </div>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Seu nome"
                  className="w-full bg-black border border-gray-700 text-white pl-12 pr-4 py-3 rounded-xl focus:outline-none focus:border-purple-600 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="text-gray-400 text-sm font-medium mb-2 block uppercase">
                E-MAIL
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2">
                  <Mail size={20} className="text-gray-400" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seu@email.com"
                  className="w-full bg-black border border-gray-700 text-white pl-12 pr-4 py-3 rounded-xl focus:outline-none focus:border-purple-600 transition-colors"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-4 rounded-xl transition-all transform hover:scale-[1.02] uppercase tracking-wide flex items-center justify-center gap-2"
            >
              <Mail size={20} />
              CONTINUAR
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
