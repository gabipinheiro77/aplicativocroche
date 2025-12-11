import { useState } from 'react';
import { Copy, Check, AlertCircle, Heart, MessageCircle } from 'lucide-react';

interface PaymentNoticeProps {
  isDarkMode: boolean;
}

export default function PaymentNotice({ isDarkMode }: PaymentNoticeProps) {
  const [paymentDone, setPaymentDone] = useState(() => {
    return localStorage.getItem('paymentDone') === 'true';
  });
  const [copied, setCopied] = useState(false);

  const pixKey = '91982151953';

  const handleCopyPix = () => {
    navigator.clipboard.writeText(pixKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePaymentDone = () => {
    setPaymentDone(true);
    localStorage.setItem('paymentDone', 'true');
  };

  return (
    <div className="mt-16 mb-8 max-w-4xl mx-auto">
      {!paymentDone ? (
        <div className="space-y-4">
          <div className={`${isDarkMode ? 'bg-red-950 border-red-700' : 'bg-red-50 border-red-200'} border-2 rounded-lg p-4 flex items-center gap-3`}>
            <AlertCircle className={`${isDarkMode ? 'text-red-400' : 'text-red-600'}`} size={20} />
            <span className={`font-bold text-sm ${isDarkMode ? 'text-red-300' : 'text-red-700'}`}>
              NÃO PERCA SEU ACESSO!
            </span>
          </div>

          <div className={`${isDarkMode ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'} border-2 rounded-lg p-6 space-y-6`}>
            <div>
              <h2 className={`text-3xl font-bold mb-3 ${isDarkMode ? 'text-red-400' : 'text-red-600'}`}>
                VOCÊ TEM APENAS 24 HORAS PARA APROVEITAR!
              </h2>
              <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Depois disso, o acesso será bloqueado automaticamente.
              </p>
            </div>

            <div className={`${isDarkMode ? 'bg-red-950 border-red-700' : 'bg-red-100 border-red-200'} border-2 rounded-lg p-4`}>
              <p className={`font-bold mb-2 ${isDarkMode ? 'text-red-300' : 'text-red-700'}`}>
                Este curso é EXCLUSIVO PARA ALUNAS QUE CONFIRMAM O APOIO.
              </p>
              <p className={`text-sm ${isDarkMode ? 'text-red-200' : 'text-red-600'}`}>
                Já vi muitas mulheres arrepndidas por deixarem passar a chance...
              </p>
            </div>

            <div>
              <p className={`font-bold mb-4 ${isDarkMode ? 'text-gray-300' : 'text-gray-800'}`}>
                POR FAVOR:
              </p>
              <div className="space-y-2">
                <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-700'}`}>
                  → Faça o Pix simbólico de R$ 19,90
                </p>
                <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-700'}`}>
                  → Chave Pix (celular): <span className="font-bold">{pixKey}</span>
                </p>
                <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-700'}`}>
                  → Nome: <span className="font-bold">Ana Cristina</span>
                </p>
                <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-700'}`}>
                  → Banco: <span className="font-bold">Cloudwalk IP LTDA</span>
                </p>
                <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-700'}`}>
                  → Me envie o comprovante na hora
                </p>
                <p className={`text-sm font-bold ${isDarkMode ? 'text-red-400' : 'text-red-600'}`}>
                  → Não deixe pra depois!
                </p>
              </div>
            </div>

            <div className={`${isDarkMode ? 'bg-gray-800 border-gray-600' : 'bg-gray-50 border-gray-200'} border-2 rounded-lg p-4`}>
              <div className="flex items-center gap-2 mb-3">
                <Copy size={16} className={isDarkMode ? 'text-gray-400' : 'text-gray-600'} />
                <span className={`font-semibold ${isDarkMode ? 'text-gray-300' : 'text-gray-800'}`}>
                  Chave PIX para copiar:
                </span>
              </div>
              <div className="flex items-center gap-2 bg-white rounded p-3 border border-gray-300">
                <span className="font-mono font-bold text-gray-900 flex-1">
                  {pixKey}
                </span>
                <button
                  onClick={handleCopyPix}
                  className={`p-2 rounded transition-colors ${copied ? 'bg-green-500 text-white' : 'bg-gray-200 hover:bg-gray-300 text-gray-800'}`}
                  title="Copiar chave PIX"
                >
                  {copied ? (
                    <Check size={18} />
                  ) : (
                    <Copy size={18} />
                  )}
                </button>
              </div>
            </div>

            <div className={`${isDarkMode ? 'bg-yellow-950 border-yellow-700' : 'bg-yellow-50 border-yellow-200'} border-2 rounded-lg p-4 flex items-start gap-3`}>
              <AlertCircle className={`${isDarkMode ? 'text-yellow-600' : 'text-yellow-700'} flex-shrink-0 mt-1`} size={20} />
              <div>
                <p className={`font-bold text-sm mb-1 ${isDarkMode ? 'text-yellow-400' : 'text-yellow-800'}`}>
                  É sério! Você pode perder o acesso de vez.
                </p>
                <p className={`text-sm ${isDarkMode ? 'text-yellow-300' : 'text-yellow-700'}`}>
                  Corre e me avisa pra eu confirmar seu acesso!
                </p>
              </div>
            </div>

            <div className={`${isDarkMode ? 'bg-pink-950 border-pink-700' : 'bg-pink-50 border-pink-200'} border-2 rounded-lg p-4`}>
              <div className="flex items-center gap-2 mb-2">
                <Heart className={`${isDarkMode ? 'text-pink-400' : 'text-pink-600'}`} size={18} />
                <p className={`font-bold text-sm ${isDarkMode ? 'text-pink-400' : 'text-pink-600'}`}>
                  Esse valor simbólico de R$ 19,90 ajuda a manter o projeto acessível
                </p>
              </div>
              <p className={`text-sm ${isDarkMode ? 'text-pink-300' : 'text-pink-700'}`}>
                para mais mulheres. <span className="font-bold">Obrigado pelo seu apoio!</span> 🙏
              </p>
            </div>

            <div className={`${isDarkMode ? 'bg-pink-900 border-pink-700' : 'bg-pink-100 border-pink-300'} border-2 rounded-lg p-4 text-center`}>
              <div className="flex items-center justify-center gap-2 mb-1">
                <MessageCircle className={`${isDarkMode ? 'text-pink-300' : 'text-pink-600'}`} size={18} />
                <p className={`font-bold text-sm ${isDarkMode ? 'text-pink-300' : 'text-pink-700'}`}>
                  Qualquer dúvida, estou aqui! 📢
                </p>
              </div>
            </div>

            <button
              onClick={handlePaymentDone}
              className={`w-full py-3 px-4 rounded-lg font-bold transition-colors text-white ${isDarkMode ? 'bg-green-600 hover:bg-green-700' : 'bg-green-500 hover:bg-green-600'}`}
            >
              Já realizei o pagamento
            </button>
          </div>
        </div>
      ) : (
        <div className={`${isDarkMode ? 'bg-green-950 border-green-700' : 'bg-green-50 border-green-300'} border-2 rounded-lg p-8 space-y-4`}>
          <div className="text-center">
            <h3 className={`text-2xl font-bold mb-2 ${isDarkMode ? 'text-green-400' : 'text-green-700'}`}>
              Obrigada por sua honestidade! 💚
            </h3>
            <p className={`text-base ${isDarkMode ? 'text-green-200' : 'text-green-800'}`}>
              Estou verificando seu pagamento agora mesmo.
            </p>
          </div>

          <div className={`${isDarkMode ? 'bg-green-900 border-green-600' : 'bg-white border-green-200'} border-2 rounded-lg p-4`}>
            <p className={`font-semibold mb-2 ${isDarkMode ? 'text-green-300' : 'text-green-700'}`}>
              ✓ Confirmação em andamento
            </p>
            <p className={`text-sm ${isDarkMode ? 'text-green-200' : 'text-green-800'}`}>
              Dentro de alguns minutos você receberá o acesso completo e ilimitado a todos os cursos.
            </p>
          </div>

          <div className={`${isDarkMode ? 'bg-blue-900 border-blue-600' : 'bg-blue-50 border-blue-200'} border-2 rounded-lg p-4`}>
            <p className={`text-sm ${isDarkMode ? 'text-blue-200' : 'text-blue-800'}`}>
              Enquanto isso, você já pode explorar o conteúdo e se preparar para começar sua jornada!
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
