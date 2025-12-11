import { ChevronLeft } from 'lucide-react';
import { useState } from 'react';

interface Lesson {
  id: number;
  title: string;
  description: string;
  youtubeUrl: string;
  order: number;
  downloadLink?: string;
  downloadLabel?: string;
}

interface LessonsPageProps {
  moduleTitle: string;
  lessons: Lesson[];
  onBack: () => void;
}

export default function LessonsPage({ moduleTitle, lessons, onBack }: LessonsPageProps) {
  const [selectedLesson, setSelectedLesson] = useState(lessons[0] || null);

  const getYoutubeEmbedUrl = (url: string) => {
    const videoId = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/)?.[1];
    return videoId ? `https://www.youtube.com/embed/${videoId}` : '';
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="sticky top-0 bg-black border-b border-gray-800 z-40">
        <div className="p-4 lg:p-6 flex items-center gap-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
          >
            <ChevronLeft size={20} />
            <span className="text-sm lg:text-base">Voltar aos Cursos</span>
          </button>
        </div>
      </div>

      <div className="p-4 lg:p-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              {selectedLesson && (
                <div className="space-y-6">
                  <div>
                    <h1 className="text-2xl lg:text-4xl font-anton text-white mb-2 uppercase tracking-wider">
                      {moduleTitle}
                    </h1>
                    <h2 className="text-lg lg:text-2xl font-semibold text-gray-300 mb-6">
                      {selectedLesson.title}
                    </h2>
                  </div>

                  {selectedLesson.youtubeUrl && (
                    <div className="relative w-full bg-black rounded-2xl overflow-hidden border border-gray-700">
                      <div className="aspect-video">
                        <iframe
                          src={getYoutubeEmbedUrl(selectedLesson.youtubeUrl)}
                          className="w-full h-full"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          title={selectedLesson.title}
                        />
                      </div>
                    </div>
                  )}

                  {selectedLesson.description && (
                    <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
                      <h3 className="text-lg font-bold text-white mb-4 uppercase tracking-wider">
                        Sobre Esta Aula
                      </h3>
                      <p className="text-gray-300 text-base leading-relaxed whitespace-pre-line">
                        {selectedLesson.description}
                      </p>
                      {selectedLesson.downloadLink && selectedLesson.downloadLabel && (
                        <div className="mt-6">
                          <a
                            href={selectedLesson.downloadLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-3 px-6 rounded-xl transition-all text-center"
                          >
                            {selectedLesson.downloadLabel}
                          </a>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="lg:col-span-1">
              <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800 h-fit">
                <div className="mb-2 text-sm text-gray-400">
                  {lessons.length} aulas disponíveis
                </div>
                <h3 className="text-lg font-bold text-white mb-6 uppercase tracking-wider">
                  {moduleTitle}
                </h3>

                <nav className="space-y-2">
                  {lessons.map((lesson) => (
                    <button
                      key={lesson.id}
                      onClick={() => setSelectedLesson(lesson)}
                      className={`w-full text-left px-4 py-3 rounded-lg transition-colors text-sm ${
                        selectedLesson?.id === lesson.id
                          ? 'bg-purple-600 text-white font-semibold'
                          : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span className="text-xs bg-gray-700 px-2 py-1 rounded mt-0.5 flex-shrink-0">
                          {lesson.order}
                        </span>
                        <span className="line-clamp-2">{lesson.title}</span>
                      </div>
                    </button>
                  ))}
                </nav>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
