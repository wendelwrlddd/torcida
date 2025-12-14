import ProductCard from './ProductCard';

const ProductShelf = ({ title, products }) => {
  // Hide prices for "Mais Vendidos" section
  const isBestSellers = title.includes('Mais Vendidos');
  
  return (
    <section className="py-12 bg-gray-50">
      <div className="container-custom">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 text-gray-900">
          {title}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              showPrice={!isBestSellers}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductShelf;
