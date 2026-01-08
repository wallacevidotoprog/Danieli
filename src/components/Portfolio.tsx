import { useState } from 'react';
import { ChevronLeft, ChevronRight, Briefcase } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'Apresentação Institucional',
    category: 'PowerPoint',
    description:
      'Apresentação corporativa desenvolvida com layout moderno, identidade visual profissional e foco em clareza na comunicação.',
    image: '/images/apresentacao.png',
  },
  {
    id: 2,
    title: 'Apresentação Executiva',
    category: 'PowerPoint',
    description:
      'Slides profissionais voltados para reuniões e apresentações estratégicas, com design limpo e organização visual eficiente.',
    image: '/images/apresentacao2.png',
  },
  {
    id: 3,
    title: 'Dashboard em Excel',
    category: 'Excel',
    description:
      'Dashboard interativo em Excel com gráficos dinâmicos, indicadores de desempenho e análises financeiras automatizadas.',
    image: '/images/dashboard.png',
  },
  {
    id: 4,
    title: 'Fluxo de Caixa em Excel',
    category: 'Excel',
    description:
      'Planilha de controle financeiro com fluxo de caixa detalhado, cálculos automáticos e visualização clara de entradas e saídas.',
    image: '/images/excel.png',
  },
  {
    id: 5,
    title: 'Formatação de Documentos ABNT',
    category: 'Formatação',
    description:
      'Formatação completa de documentos acadêmicos conforme normas ABNT, incluindo margens, citações, referências e estrutura.',
    image: '/images/formatacao.png',
  },
  {
    id: 6,
    title: 'Digitalização de Documentos',
    category: 'Digitação',
    description:
      'Digitalização e organização de documentos físicos, com conversão para formato digital e padronização de arquivos.',
    image: '/images/digitacao.jpg',
  },
];



export function Portfolio() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % projects.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? projects.length - 1 : prevIndex - 1
    );
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <section id="portfolio" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full mb-6">
            <Briefcase size={32} />
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Portfólio</h2>
          <p className="text-xl text-gray-600">
            Alguns exemplos dos meus trabalhos
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="relative h-96 md:h-[500px]">
              <img
                src={projects[currentIndex].image}
                alt={projects[currentIndex].title}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-8 text-white">
                <span className="inline-block bg-emerald-500 text-white px-3 py-1 rounded-full text-sm font-semibold mb-2">
                  {projects[currentIndex].category}
                </span>
                <h3 className="text-2xl font-bold mb-2">
                  {projects[currentIndex].title}
                </h3>
                <p className="text-gray-200">
                  {projects[currentIndex].description}
                </p>
              </div>
            </div>

            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg transition-all"
              aria-label="Previous slide"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg transition-all"
              aria-label="Next slide"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          <div className="flex justify-center gap-2 mt-6">
            {projects.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentIndex
                    ? 'bg-emerald-600 w-8'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
