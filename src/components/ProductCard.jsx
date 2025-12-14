import { useState } from 'react';
import { Star, Instagram } from 'lucide-react';

const ProductCard = ({ product, showPrice = true }) => {
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [currentImage, setCurrentImage] = useState(0);

  const formatPrice = (price) => {
    return price.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    });
  };

  const installmentPrice = (product.price / product.installments).toFixed(2);

  const handlePurchase = () => {
    const message = encodeURIComponent(`Olá! Gostaria de comprar: ${product.name} - ${formatPrice(product.price)}`);
    window.open(`https://instagram.com/direct/t/?text=${message}`, '_blank');
  };

  return (
    <div className="card p-4 group">
      {/* Image Container */}
      <div className="relative mb-4 overflow-hidden rounded-xl">
        {/* Badge */}
        {product.badge && (
          <div className={`absolute top-2 left-2 z-10 ${product.soldOut ? 'bg-red-600' : 'bg-primary-600'} text-white text-xs font-bold px-3 py-1 rounded-full`}>
            {product.badge}
          </div>
        )}

        {/* Product Image */}
        <div className="aspect-square bg-gray-100 rounded-xl overflow-hidden">
          <img
            src={product.images[currentImage]}
            alt={product.name}
            className={`w-full h-full object-cover group-hover:scale-110 transition-transform duration-300 ${product.soldOut ? 'opacity-60' : ''}`}
          />
        </div>

        {/* Image Indicators (if multiple images) */}
        {product.images.length > 1 && (
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
            {product.images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImage(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentImage ? 'bg-white w-4' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Color Selector */}
      {!product.soldOut && (
        <div className="flex gap-2 mb-3">
          {product.colors.map((color) => (
            <button
              key={color.name}
              onClick={() => setSelectedColor(color)}
              className={`w-6 h-6 rounded-full border-2 transition-all ${
                selectedColor.name === color.name
                  ? 'border-primary-600 scale-110'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
              style={{ backgroundColor: color.hex }}
              title={color.name}
            />
          ))}
        </div>
      )}

      {/* Product Info */}
      <h3 className="text-gray-900 font-semibold mb-2 line-clamp-2 min-h-[3rem]">
        {product.name}
      </h3>

      {/* Rating */}
      <div className="flex items-center gap-1 mb-2">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={14}
            className={i < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
          />
        ))}
        <span className="text-xs text-gray-600 ml-1">({product.rating})</span>
      </div>

      {/* Pricing - Show only if showPrice is true (not in bestsellers) */}
      {showPrice && !product.soldOut && (
        <div className="mb-3">
          {product.oldPrice && (
            <p className="text-sm text-gray-400 line-through">
              {formatPrice(product.oldPrice)}
            </p>
          )}
          <p className="text-2xl font-bold text-primary-600">
            {formatPrice(product.price)}
          </p>
          <p className="text-sm text-gray-600">
            ou {product.installments}x de R$ {installmentPrice} sem juros
          </p>
        </div>
      )}

      {/* Buy Button */}
      {!product.soldOut ? (
        <button 
          onClick={handlePurchase}
          className="w-full btn-primary flex items-center justify-center gap-2"
        >
          <Instagram size={20} />
          Finalizar no Instagram
        </button>
      ) : (
        <button 
          disabled
          className="w-full bg-gray-300 text-gray-500 font-semibold py-3 px-6 rounded-full cursor-not-allowed"
        >
          Produto Esgotado
        </button>
      )}
    </div>
  );
};

export default ProductCard;
