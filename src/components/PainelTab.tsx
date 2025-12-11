import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ModuleCard from './ModuleCard';

interface Module {
  id: number;
  title: string;
  imageUrl: string;
}

interface PainelTabProps {
  modules: Module[];
}

export default function PainelTab({ modules }: PainelTabProps) {
  const scrollRef1 = useRef<HTMLDivElement>(null);
  const scrollRef2 = useRef<HTMLDivElement>(null);
  const [showLeftArrow1, setShowLeftArrow1] = useState(false);
  const [showRightArrow1, setShowRightArrow1] = useState(true);
  const [showLeftArrow2, setShowLeftArrow2] = useState(false);
  const [showRightArrow2, setShowRightArrow2] = useState(true);

  const firstSectionModules = modules.slice(0, 3);
  const secondSectionModules = modules.slice(3, 6);

  const scroll = (ref: React.RefObject<HTMLDivElement>, direction: 'left' | 'right') => {
    if (!ref.current) return;
    const scrollAmount = 300;
    ref.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  const handleScroll1 = () => {
    if (!scrollRef1.current) return;
    setShowLeftArrow1(scrollRef1.current.scrollLeft > 0);
    setShowRightArrow1(
      scrollRef1.current.scrollLeft < scrollRef1.current.scrollWidth - scrollRef1.current.clientWidth - 10
    );
  };

  const handleScroll2 = () => {
    if (!scrollRef2.current) return;
    setShowLeftArrow2(scrollRef2.current.scrollLeft > 0);
    setShowRightArrow2(
      scrollRef2.current.scrollLeft < scrollRef2.current.scrollWidth - scrollRef2.current.clientWidth - 10
    );
  };

  return (
    <div className="space-y-12">
      <div>
        <h2 className="text-2xl font-anton text-white mb-6 uppercase tracking-wider">
          Primeiros Passos
        </h2>

        <div className="relative group">
          {showLeftArrow1 && (
            <button
              onClick={() => scroll(scrollRef1, 'left')}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-yellow-500 hover:bg-yellow-600 text-black p-2 rounded-full transition-all"
            >
              <ChevronLeft size={24} />
            </button>
          )}

          <div
            ref={scrollRef1}
            onScroll={handleScroll1}
            className="flex gap-4 overflow-x-auto scroll-smooth pb-4 px-4 hide-scrollbar"
          >
            {firstSectionModules.map((module) => (
              <div
                key={module.id}
                className="flex-shrink-0 w-56 group/card"
              >
                <ModuleCard
                  imageUrl={module.imageUrl}
                  title={module.title}
                  moduleId={module.id}
                />
              </div>
            ))}
          </div>

          {showRightArrow1 && (
            <button
              onClick={() => scroll(scrollRef1, 'right')}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-yellow-500 hover:bg-yellow-600 text-black p-2 rounded-full transition-all"
            >
              <ChevronRight size={24} />
            </button>
          )}
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-anton text-white mb-6 uppercase tracking-wider">
          Mentalidade e Estrutura
        </h2>

        <div className="relative group">
          {showLeftArrow2 && (
            <button
              onClick={() => scroll(scrollRef2, 'left')}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-yellow-500 hover:bg-yellow-600 text-black p-2 rounded-full transition-all"
            >
              <ChevronLeft size={24} />
            </button>
          )}

          <div
            ref={scrollRef2}
            onScroll={handleScroll2}
            className="flex gap-4 overflow-x-auto scroll-smooth pb-4 px-4 hide-scrollbar"
          >
            {secondSectionModules.map((module) => (
              <div
                key={module.id}
                className="flex-shrink-0 w-56 group/card"
              >
                <ModuleCard
                  imageUrl={module.imageUrl}
                  title={module.title}
                  moduleId={module.id}
                />
              </div>
            ))}
          </div>

          {showRightArrow2 && (
            <button
              onClick={() => scroll(scrollRef2, 'right')}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-yellow-500 hover:bg-yellow-600 text-black p-2 rounded-full transition-all"
            >
              <ChevronRight size={24} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
