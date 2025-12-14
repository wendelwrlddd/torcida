import { categoryBanners } from '../data/categories';

const CategoryMosaic = () => {
  return (
    <section className="py-12 bg-gray-50">
      <div className="container-custom">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 text-gray-900">
          Explore por Categoria
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categoryBanners.map((banner) => (
            <a
              key={banner.id}
              href={banner.link}
              className="group relative overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-all h-64"
            >
              {/* Background Image */}
              <div
                className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-500"
                style={{ backgroundImage: `url(${banner.image})` }}
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
              
              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-2xl font-bold mb-2">{banner.title}</h3>
                <p className="text-sm opacity-90 mb-4">{banner.description}</p>
                <span className="inline-block bg-white text-gray-900 font-semibold px-4 py-2 rounded-full text-sm group-hover:bg-primary-600 group-hover:text-white transition-colors">
                  Ver Produtos
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryMosaic;
