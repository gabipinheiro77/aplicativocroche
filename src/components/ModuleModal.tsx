import { X } from 'lucide-react';
import { ReactNode } from 'react';

interface ModuleModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  actionButton?: {
    label: string;
    href?: string;
    onClick?: () => void;
  };
}

export default function ModuleModal({
  isOpen,
  onClose,
  title,
  children,
  actionButton,
}: ModuleModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <div className="bg-gradient-to-b from-gray-900 to-gray-950 rounded-3xl border border-gray-800 max-w-2xl w-full max-h-[90vh] overflow-y-auto relative">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-gray-400 hover:text-white transition-colors z-10"
        >
          <X size={28} />
        </button>

        <div className="p-8">
          <h2 className="text-3xl font-anton text-white mb-6 uppercase tracking-wider">
            {title}
          </h2>

          <div className="text-gray-300 text-sm leading-relaxed mb-8 space-y-4">
            {children}
          </div>

          {actionButton && actionButton.href && actionButton.label && (
            <div className="mt-8">
              <a
                href={actionButton.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-3 rounded-xl transition-all text-center block"
              >
                {actionButton.label}
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
