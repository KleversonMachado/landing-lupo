import {
  Menu,
  Instagram,
  Facebook,
  MapPin,
  Droplets,
  Wind,
  Shirt,
  AlertCircle,
  X,
} from "lucide-react";
import { useState } from "react";
import logoLupo from "../imports/image.png";

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const sizes = [
    { size: "PP", bust: "78-82", waist: "60-64", hip: "86-90" },
    { size: "P", bust: "82-86", waist: "64-68", hip: "90-94" },
    { size: "M", bust: "86-90", waist: "68-72", hip: "94-98" },
    { size: "G", bust: "90-94", waist: "72-76", hip: "98-102" },
    { size: "GG", bust: "94-100", waist: "76-82", hip: "102-108" },
  ];

  const washingTips = [
    {
      icon: <Droplets className="w-8 h-8 text-white" />,
      title: "Temperatura da Água",
      description:
        "Lave com água fria ou morna (máx. 30°C) para preservar as fibras e cores.",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: <Wind className="w-8 h-8 text-white" />,
      title: "Secagem",
      description:
        "Seque à sombra, evitando luz solar direta. Não use secadora.",
      color: "from-slate-600 to-gray-600",
    },
    {
      icon: <Shirt className="w-8 h-8 text-white" />,
      title: "Lavagem Delicada",
      description:
        "Use ciclo delicado e coloque as peças em sacos de proteção (lingerie bag).",
      color: "from-blue-600 to-cyan-600",
    },
  ];

  const warnings = [
    "Não use alvejante ou água sanitária",
    "Evite amaciantes em excesso",
    "Não torça as peças com força",
    "Separe cores claras e escuras",
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header Fixo */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-4 flex items-center justify-between">
          <a href="#home">
            <img
              src={logoLupo}
              alt="Lupo Logo"
              className="h-10 object-contain"
            />
          </a>
          <nav className="hidden md:flex items-center gap-6">
            <a
              href="#home"
              className="text-gray-700 hover:text-blue-600 transition-colors"
            >
              Início
            </a>
            <a
              href="#size-guide"
              className="text-gray-700 hover:text-blue-600 transition-colors"
            >
              Tamanhos
            </a>
            <a
              href="#washing"
              className="text-gray-700 hover:text-blue-600 transition-colors"
            >
              Cuidados
            </a>
          </nav>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-gray-700" />
            ) : (
              <Menu className="w-6 h-6 text-gray-700" />
            )}
          </button>
        </div>

        {/* Menu Mobile */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <nav className="flex flex-col">
              <a
                href="#home"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors border-b border-gray-100"
              >
                Início
              </a>
              <a
                href="#size-guide"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors border-b border-gray-100"
              >
                Tamanhos
              </a>
              <a
                href="#washing"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
              >
                Cuidados
              </a>
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="relative min-h-[85vh] md:min-h-[90vh] overflow-hidden bg-gradient-to-br from-slate-50 via-gray-50 to-blue-50"
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-slate-400 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 lg:px-8 py-16 md:py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center min-h-[70vh]">
            {/* Conteúdo Esquerdo */}
            <div className="space-y-8 z-10">
              <h1 className="text-5xl md:text-7xl font-bold leading-tight text-gray-900">
                <span className="bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 bg-clip-text text-transparent">
                  Guia Completo
                </span>
                <br />
                Lupo
              </h1>

              <p className="text-xl text-gray-600 leading-relaxed max-w-lg">
                Tudo o que você precisa saber para escolher o
                <strong className="text-blue-600"> tamanho perfeito</strong> e
                <strong className="text-cyan-600"> cuidar corretamente</strong>{" "}
                das suas peças.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <a
                  href="#size-guide"
                  className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-8 py-4 rounded-2xl font-semibold hover:shadow-2xl hover:-translate-y-1 transition-all text-center"
                >
                  Guia de Tamanhos
                </a>
                <a
                  href="#washing"
                  className="bg-white border-2 border-gray-300 text-gray-800 px-8 py-4 rounded-2xl font-semibold hover:border-blue-400 hover:shadow-xl transition-all text-center"
                >
                  Dicas de Cuidado
                </a>
              </div>
            </div>

            {/* Conteúdo Direito - Imagem */}
            <div className="relative hidden md:block">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400 via-cyan-400 to-teal-400 rounded-[3rem] rotate-6 opacity-20"></div>
                <div className="relative bg-white rounded-[3rem] overflow-hidden shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1774414489812-f863c5bd32f4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
                    alt="Lupo Coleção"
                    className="w-full h-[600px] object-cover"
                  />
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-slate-800/90 to-transparent p-8 text-white">
                    <p className="text-2xl font-bold">Conforto & Qualidade</p>
                    <p className="text-sm opacity-90">
                      Encontre seu tamanho ideal
                    </p>
                  </div>
                </div>
              </div>

              {/* Elementos decorativos flutuantes */}
              <div className="absolute -top-4 -right-4 bg-gradient-to-br from-blue-500 to-cyan-500 w-24 h-24 rounded-full flex items-center justify-center text-white text-3xl shadow-xl">
                🎯
              </div>
              <div className="absolute -bottom-4 -left-4 bg-gradient-to-br from-slate-500 to-gray-500 w-20 h-20 rounded-full flex items-center justify-center text-white text-2xl shadow-xl">
                ⚡
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <p className="text-sm text-gray-500">Descubra mais</p>
          <div className="w-1 h-8 bg-gradient-to-b from-blue-400 to-transparent rounded-full"></div>
        </div>
      </section>

      {/* Guia de Tamanhos */}
      <section id="size-guide" className="py-16 md:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              📏 Guia de Tamanhos
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Encontre o tamanho perfeito para você. Use nossas medidas de
              referência para garantir o melhor ajuste.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <h3 className="font-semibold text-gray-800 mb-4 text-lg">
                📐 Como medir corretamente
              </h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start gap-3">
                  <span className="text-blue-600 font-bold">•</span>
                  <div>
                    <strong className="text-gray-800">Busto:</strong> Contorne a
                    parte mais cheia do busto mantendo a fita métrica paralela
                    ao chão
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-600 font-bold">•</span>
                  <div>
                    <strong className="text-gray-800">Cintura:</strong> Meça na
                    parte mais estreita do tronco, geralmente acima do umbigo
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-600 font-bold">•</span>
                  <div>
                    <strong className="text-gray-800">Quadril:</strong> Contorne
                    a parte mais larga dos quadris
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-blue-50 p-6 rounded-2xl border-2 border-blue-200">
              <h3 className="font-semibold text-gray-800 mb-3 text-lg">
                💡 Dica Importante
              </h3>
              <p className="text-gray-600 mb-3">
                Em caso de dúvida entre dois tamanhos, escolha o maior para
                maior conforto.
              </p>
              <p className="text-gray-600">
                Nossa equipe está sempre disponível na loja para ajudar você a
                encontrar o tamanho ideal!
              </p>
            </div>
          </div>

          <div className="overflow-x-auto bg-white rounded-2xl shadow-lg">
            <table className="w-full">
              <thead>
                <tr className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white">
                  <th className="p-4 text-left">Tamanho</th>
                  <th className="p-4 text-center">Busto (cm)</th>
                  <th className="p-4 text-center">Cintura (cm)</th>
                  <th className="p-4 text-center">Quadril (cm)</th>
                </tr>
              </thead>
              <tbody>
                {sizes.map((item, index) => (
                  <tr
                    key={item.size}
                    className={`${
                      index % 2 === 0 ? "bg-gray-50" : "bg-white"
                    } hover:bg-blue-50 transition-colors`}
                  >
                    <td className="p-4 font-semibold text-blue-600 text-lg">
                      {item.size}
                    </td>
                    <td className="p-4 text-center text-gray-700">
                      {item.bust}
                    </td>
                    <td className="p-4 text-center text-gray-700">
                      {item.waist}
                    </td>
                    <td className="p-4 text-center text-gray-700">
                      {item.hip}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Dicas de Lavagem */}
      <section id="washing" className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              🧼 Dicas de Lavagem
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Cuide bem das suas peças Lupo para que elas durem muito mais tempo
              mantendo a qualidade.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {washingTips.map((tip, index) => (
              <div
                key={index}
                className="bg-white border-2 border-gray-100 rounded-2xl p-6 hover:border-gray-200 hover:shadow-lg transition-all"
              >
                <div
                  className={`p-4 bg-gradient-to-br ${tip.color} rounded-2xl w-fit mb-4`}
                >
                  <div className="text-white">{tip.icon}</div>
                </div>
                <h3 className="font-semibold text-gray-800 mb-2 text-lg">
                  {tip.title}
                </h3>
                <p className="text-gray-600">{tip.description}</p>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-red-50 p-6 rounded-2xl border-2 border-red-200">
              <div className="flex items-center gap-3 mb-4">
                <AlertCircle className="w-6 h-6 text-red-500" />
                <h3 className="font-semibold text-gray-800 text-lg">
                  O que evitar
                </h3>
              </div>
              <ul className="space-y-3">
                {warnings.map((warning, index) => (
                  <li
                    key={index}
                    className="text-gray-700 flex items-start gap-3"
                  >
                    <span className="text-red-500 font-bold text-lg">✗</span>
                    <span>{warning}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-6 rounded-2xl flex flex-col justify-center">
              <h3 className="font-semibold text-gray-800 mb-3 text-lg">
                🏷️ Sempre verifique a etiqueta
              </h3>
              <p className="text-gray-600 mb-4">
                Cada peça possui uma etiqueta com símbolos que indicam os
                cuidados específicos necessários.
              </p>
              <p className="text-gray-600">
                Em caso de dúvida, consulte nossa equipe na loja física!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="bg-white p-3 rounded-lg w-fit mb-4">
                <img
                  src={logoLupo}
                  alt="Lupo Logo"
                  className="h-10 object-contain"
                />
              </div>
              <p className="text-gray-400 text-sm">
                Conforto e qualidade em cada peça. Lupo, sempre cuidando de
                você.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Nossa Loja</h3>
              <div className="flex items-start gap-3 text-gray-400 text-sm">
                <MapPin className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-white">Shopping Palladium</p>
                  <p>Av. Pres. Kennedy, 4121 - Portão</p>
                  <p>Curitiba, PR - CEP 80610-010</p>
                  <p className="mt-2 text-gray-300">Seg - Sex: 11h às 23h</p>
                  <p className="text-gray-300">Sáb: 10h às 22h</p>
                  <p className="text-gray-300">Dom: 14h às 20h</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Redes Sociais</h3>
              <div className="flex gap-4">
                <a
                  href="https://www.instagram.com/lupo_palladium/"
                  className="p-3 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
                >
                  <Instagram className="w-6 h-6" />
                </a>
                <a
                  href="https://www.facebook.com/LupoOficial/?locale=pt_BR"
                  className="p-3 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
                >
                  <Facebook className="w-6 h-6" />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
            <p>
              © 2026 Lupo. Todos os direitos reservados. Projeto de extensão
              universitária - ADS
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
