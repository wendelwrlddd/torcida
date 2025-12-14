import { useState, useEffect } from 'react';
import { ShoppingCart } from 'lucide-react';

const purchaseNames = [
  'João Silva', 'Maria Santos', 'Pedro Oliveira', 'Ana Costa', 'Carlos Souza',
  'Juliana Lima', 'Rafael Alves', 'Fernanda Rocha', 'Lucas Martins', 'Camila Ferreira',
  'Bruno Carvalho', 'Patricia Mendes', 'Rodrigo Barbosa', 'Beatriz Gomes', 'Felipe Ribeiro',
  'Amanda Dias', 'Gustavo Araújo', 'Larissa Cardoso', 'Thiago Pereira', 'Isabela Correia'
];

const productNames = [
  'Copo Térmico Flamengo',
  'Copo Térmico Vasco',
  'Copo Térmico Cruzeiro',
  'Copo Térmico Internacional',
  'Copo Stanley Seleção',
  'Kit 3 Cores Flamengo'
];

const PurchaseNotifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [nextId, setNextId] = useState(0);

  useEffect(() => {
    const showNotification = () => {
      const randomName = purchaseNames[Math.floor(Math.random() * purchaseNames.length)];
      const randomProduct = productNames[Math.floor(Math.random() * productNames.length)];
      const randomTime = Math.floor(Math.random() * 30) + 1; // 1-30 minutos atrás
      
      const newNotification = {
        id: nextId,
        name: randomName,
        product: randomProduct,
        time: randomTime
      };

      setNotifications(prev => [...prev, newNotification]);
      setNextId(prev => prev + 1);

      // Remove notification after 5 seconds
      setTimeout(() => {
        setNotifications(prev => prev.filter(n => n.id !== newNotification.id));
      }, 5000);
    };

    // Show first notification after 3 seconds
    const firstTimeout = setTimeout(showNotification, 3000);

    // Then show notifications every 8-15 seconds
    const interval = setInterval(() => {
      showNotification();
    }, Math.random() * 7000 + 8000); // 8-15 seconds

    return () => {
      clearTimeout(firstTimeout);
      clearInterval(interval);
    };
  }, [nextId]);

  return (
    <div className="fixed bottom-4 left-4 z-50 space-y-2">
      {notifications.map((notification) => (
        <div
          key={notification.id}
          className="bg-white shadow-lg rounded-lg p-4 flex items-start gap-3 max-w-sm animate-slide-in border-l-4 border-green-500"
        >
          <div className="bg-green-100 p-2 rounded-full">
            <ShoppingCart className="w-5 h-5 text-green-600" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-gray-800">
              {notification.name}
            </p>
            <p className="text-xs text-gray-600">
              Comprou: <span className="font-medium">{notification.product}</span>
            </p>
            <p className="text-xs text-gray-400 mt-1">
              {notification.time} {notification.time === 1 ? 'minuto' : 'minutos'} atrás
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PurchaseNotifications;
