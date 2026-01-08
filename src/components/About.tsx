import { User } from 'lucide-react';

export function About() {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full mb-6">
            <User size={32} />
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Sobre Mim</h2>
          <p className="text-lg text-gray-600 leading-relaxed mb-4">
            Olá! Sou Danieli Simões, profissional especializada em criar
            soluções digitais que transformam ideias em realidade. Com expertise
            em ferramentas como PowerPoint e Excel, ajudo pessoas e
            empresas a comunicarem suas mensagens de forma clara e impactante.
          </p>
          <p className="text-lg text-gray-600 leading-relaxed">
            Meu trabalho combina criatividade, precisão e atenção aos detalhes
            para entregar resultados que superam expectativas. Seja uma
            apresentação profissional, planilhas organizadas ou designs
            personalizados, estou aqui para ajudar você a alcançar seus objetivos.
          </p>
        </div>
      </div>
    </section>
  );
}
