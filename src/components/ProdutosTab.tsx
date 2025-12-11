interface Produto {
  id: string;
  title: string;
  description: string;
  price: number;
  image_url: string;
  checkoutUrl?: string;
}

interface ProdutosTabProps {
  produtos?: Produto[];
}

const defaultProdutos: Produto[] = [
  {
    id: '1',
    title: '100 VESTIDOS DE CROCHE',
    description: '100 receitas de lindos vestidos de Croche',
    price: 8.90,
    image_url: 'https://i.imgur.com/QdbVC6h.png',
    checkoutUrl: 'https://www.ggcheckout.com/checkout/v2/fQTzB2cVbnTLyx7ONjKk',
  },
  {
    id: '2',
    title: '50 RECEITAS DE SOUSPLATS',
    description: 'Modelos lindos e rapidos para mesa posta',
    price: 7.90,
    image_url: 'https://i.imgur.com/ryWIQzi.png',
    checkoutUrl: 'https://www.ggcheckout.com/checkout/v2/WWYlMPcq8gHZ5zItqapb',
  },
  {
    id: '3',
    title: '500 RECEITAS DE AMIGURUMIS',
    description: 'Pecas fofas que encantam e vendem bem',
    price: 10.00,
    image_url: 'https://i.imgur.com/A5LYQri.png',
    checkoutUrl: 'https://www.ggcheckout.com/checkout/v2/CROsE8wl6Kue16BPZCon',
  },
  {
    id: '4',
    title: '100 TAPETES DE CROCHE',
    description: 'Aprenda +100 Receitas de Tapetes em Croche e aumente seus lucros.',
    price: 6.90,
    image_url: 'https://i.imgur.com/jVgPZR1.png',
    checkoutUrl: 'https://www.ggcheckout.com/checkout/v2/3PIHDGfEzGwzi75J9uH0',
  },
  {
    id: '6',
    title: '100 BIQUÍNIS DE CROCHÊ',
    description: 'Receba 100 Biqunís de crochê',
    price: 6.90,
    image_url: 'https://i.imgur.com/UUozrTc.png',
    checkoutUrl: 'https://www.ggcheckout.com/checkout/v2/fQTzB2cVbnTLyx7ONjKk',
  },
];

export default function ProdutosTab({ produtos = defaultProdutos }: ProdutosTabProps) {

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl lg:text-4xl font-anton text-white uppercase tracking-wider">
          PRODUTOS
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {produtos.map((produto) => (
          <a
            key={produto.id}
            href={produto.checkoutUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gray-900 rounded-xl overflow-hidden hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-300 transform hover:scale-105 hover:-translate-y-2 cursor-pointer group block"
          >
            <div className="aspect-square overflow-hidden bg-gray-800">
              <img
                src={produto.image_url}
                alt={produto.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
            <div className="p-4">
              <h3 className="text-white font-bold text-lg mb-2 group-hover:text-blue-300 transition-colors">{produto.title}</h3>
              <p className="text-gray-400 text-sm mb-4 line-clamp-2">{produto.description}</p>
              <div className="text-green-500 font-bold text-xl group-hover:text-green-400 transition-colors">R$ {produto.price.toFixed(2)}</div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
