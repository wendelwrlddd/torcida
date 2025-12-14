const CorporateBanner = () => {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://via.placeholder.com/1920x800/1E40AF/FFFFFF?text=Vendas+Corporativas)',
        }}
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary-900/90 to-primary-700/80" />
      
      {/* Content */}
      <div className="container-custom relative z-10">
        <div className="max-w-2xl text-white">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Vendas Corporativas
          </h2>
          <p className="text-xl md:text-2xl mb-8 opacity-95">
            Soluções personalizadas para sua empresa. Condições especiais para compras em grande quantidade.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#contato"
              className="inline-block bg-white text-primary-600 font-bold py-4 px-8 rounded-xl hover:bg-gray-100 transition-colors text-center"
            >
              Solicitar Orçamento
            </a>
            <a
              href="#sobre"
              className="inline-block bg-transparent border-2 border-white text-white font-bold py-4 px-8 rounded-xl hover:bg-white hover:text-primary-600 transition-colors text-center"
            >
              Saiba Mais
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CorporateBanner;
