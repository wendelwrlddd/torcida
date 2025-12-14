import { Truck, Tag } from 'lucide-react';

const TrustBar = () => {
  return (
    <section className="bg-primary-600 text-white py-3">
      <div className="container-custom">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12">
          <div className="flex items-center gap-2">
            <Truck size={24} />
            <span className="font-semibold">Frete Grátis acima de R$ 99</span>
          </div>
          <div className="flex items-center gap-2">
            <Tag size={24} />
            <span className="font-semibold">Cupons de Desconto Exclusivos</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustBar;
