import { categories } from '../data/categories';

const VisualNavMenu = () => {
  return (
    <section className="py-6 md:py-8 bg-white border-b border-gray-200">
      <div className="container-custom">
        <div className="flex gap-4 md:gap-6 lg:gap-8 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((category) => {
            return (
              <a
                key={category.id}
                href={category.link}
                className="flex flex-col items-center gap-2 group min-w-[80px] md:min-w-[100px] relative"
              >
                <div className={`w-16 h-16 md:w-24 md:h-24 lg:w-28 lg:h-28 rounded-full bg-white border-4 ${category.soldOut ? 'border-gray-300 opacity-60' : 'border-primary-500'} flex items-center justify-center shadow-lg group-hover:shadow-xl group-hover:scale-105 transition-all p-2 md:p-3 relative`}>
                  <img 
                    src={category.icon} 
                    alt={category.name}
                    className={`w-full h-full object-contain ${category.soldOut ? 'grayscale' : ''}`}
                  />
                  {category.soldOut && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 rounded-full">
                      <span className="text-white font-bold text-xs md:text-sm">ESGOTADO</span>
                    </div>
                  )}
                </div>
                <span className={`text-xs md:text-sm lg:text-base font-bold text-center group-hover:text-primary-600 transition-colors ${category.soldOut ? 'text-gray-400' : 'text-gray-800'}`}>
                  {category.name}
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default VisualNavMenu;
