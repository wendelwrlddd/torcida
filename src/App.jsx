import Header from './components/Header';
import HeroCarousel from './components/HeroCarousel';
import VisualNavMenu from './components/VisualNavMenu';
import TrustBar from './components/TrustBar';
import ProductShelf from './components/ProductShelf';
import ProductCarousel from './components/ProductCarousel';
import CategoryMosaic from './components/CategoryMosaic';
import CorporateBanner from './components/CorporateBanner';
import SocialProof from './components/SocialProof';
import PurchaseNotifications from './components/PurchaseNotifications';
import { products } from './data/products';

function App() {
  // Dividir produtos por categoria
  const bestSellers = products.filter(p => p.bestSeller && !p.soldOut);
  const featuredProducts = products.filter(p => !p.soldOut).slice(0, 8);
  const relatedProducts = products.filter(p => !p.soldOut).slice(4, 10);

  return (
    <div className="min-h-screen bg-white">
      {/* Notificações de Compra */}
      <PurchaseNotifications />

      {/* 1. Header Sticky */}
      <Header />

      {/* 2. Hero Section (Carrossel) */}
      <HeroCarousel />

      {/* 3. Menu de Navegação Visual (Circular) */}
      <VisualNavMenu />

      {/* 4. Barra de Confiança (Trust Bar) */}
      <TrustBar />

      {/* 5. MAIS VENDIDOS */}
      {bestSellers.length > 0 && (
        <ProductShelf 
          title="🔥 Mais Vendidos" 
          products={bestSellers}
        />
      )}

      {/* 6. Vitrine de Produtos (Product Shelf) */}
      <ProductShelf 
        title="Ofertas e Lançamentos" 
        products={featuredProducts}
      />

      {/* 7. Seção "Quem viu, também viu" */}
      <ProductCarousel 
        title="Quem viu, também viu" 
        products={relatedProducts}
      />

      {/* 8. Mosaico de Categorias */}
      <CategoryMosaic />

      {/* 9. Banner Corporativo/Institucional */}
      <CorporateBanner />

      {/* 10. Seção de Prova Social (Reviews) */}
      <SocialProof />

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Torcida Térmica</h3>
              <p className="text-gray-400">
                Copos térmicos oficiais do seu time do coração.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Institucional</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#sobre" className="hover:text-white transition-colors">Sobre Nós</a></li>
                <li><a href="#contato" className="hover:text-white transition-colors">Contato</a></li>
                <li><a href="#trabalhe" className="hover:text-white transition-colors">Trabalhe Conosco</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Ajuda</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#faq" className="hover:text-white transition-colors">FAQ</a></li>
                <li><a href="#trocas" className="hover:text-white transition-colors">Trocas e Devoluções</a></li>
                <li><a href="#entrega" className="hover:text-white transition-colors">Política de Entrega</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Redes Sociais</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#instagram" className="hover:text-white transition-colors">Instagram</a></li>
                <li><a href="#facebook" className="hover:text-white transition-colors">Facebook</a></li>
                <li><a href="#twitter" className="hover:text-white transition-colors">Twitter</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Torcida Térmica. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
