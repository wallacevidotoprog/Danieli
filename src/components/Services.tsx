import { Presentation, Table2, Keyboard, Palette, FileSpreadsheet, BarChart3 } from 'lucide-react';

const services = [
  {
    icon: Presentation,
    title: 'PowerPoint',
    description: 'Apresentações profissionais e impactantes que capturam a atenção do seu público.',
  },
  {
    icon: FileSpreadsheet,
    title: 'Excel',
    description: 'Planilhas organizadas, fórmulas e análise de dados eficiente.',
  },
  {
    icon: Keyboard,
    title: 'Digitação',
    description: 'Digitação rápida e precisa de documentos, transcrições e textos diversos.',
  },
  {
    icon: Table2,
    title: 'Formatação',
    description: 'Formatação profissional de documentos, relatórios e trabalhos acadêmicos.',
  },
  {
    icon: BarChart3,
    title: 'Visualização de Dados',
    description: 'Gráficos e dashboards que transformam dados em insights visuais.',
  },
];

export function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Serviços</h2>
          <p className="text-xl text-gray-600">
            Soluções completas para suas necessidades digitais
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-gray-50 p-8 rounded-xl hover:shadow-xl transition-shadow duration-300 border border-gray-100"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 bg-emerald-100 text-emerald-600 rounded-lg mb-4">
                  <Icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
