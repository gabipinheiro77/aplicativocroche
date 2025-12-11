import { useState } from 'react';
import ModuleModal from './ModuleModal';
import { moduleContents } from '../data/moduleContent';

interface ModuleCardProps {
  imageUrl: string;
  title: string;
  moduleId: number;
  onSelect?: (moduleId: number) => void;
}

export default function ModuleCard({ imageUrl, title, moduleId, onSelect }: ModuleCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const moduleContent = moduleContents.find(m => m.id === moduleId);

  const handleClick = () => {
    if (onSelect) {
      onSelect(moduleId);
    } else {
      setIsModalOpen(true);
    }
  };

  return (
    <>
      <div
        onClick={handleClick}
        className="relative overflow-hidden rounded-lg md:rounded-2xl cursor-pointer transform transition-all duration-300 hover:scale-95 hover:z-10 hover:shadow-lg hover:shadow-purple-500/30 w-full border-2 border-gray-600"
      >
        <div className="relative overflow-hidden rounded-lg md:rounded-2xl">
          <img
            src={imageUrl}
            alt={title}
            loading="lazy"
            className="w-full h-auto transition-transform duration-300 hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
        </div>
      </div>

      {moduleContent && !onSelect && (
        <ModuleModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title={moduleContent.title}
          actionButton={
            moduleContent.buttonLabel && moduleContent.buttonHref
              ? {
                  label: moduleContent.buttonLabel,
                  href: moduleContent.buttonHref,
                }
              : undefined
          }
        >
          {moduleContent.content}
        </ModuleModal>
      )}
    </>
  );
}
