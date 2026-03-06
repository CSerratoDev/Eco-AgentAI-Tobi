interface Product {
    id: string;
    name: string;
    price: number;
    quantity: number;
}

// Datos para Test
const mockProducts: Product[] = [
    { id: '1', name: 'Teclado Mecánico Minimalista', price: 120, quantity: 1 },
    { id: '2', name: 'Ratón Ergonómico', price: 80, quantity: 2 },
];
const SHIPPING_COST = 15.00;


// products-cart: Obtiene y muestra los productos
const ProductList = ({ products }: { products: Product[] }) => (
    <div className="flex flex-col gap-4">
        <h2 className="text-xl font-semibold text-gray-800 border-b pb-2">Tu Carrito</h2>
        {products.length === 0 ? ( <p className="text-gray-500">Tu carrito está vacío.</p> ) : (
            products.map((product) => (
                <div key={product.id} className="flex justify-between items-center p-4 bg-white rounded-lg shadow-sm border border-gray-100">
                    <div>
                        <p className="font-medium text-gray-900">{product.name}</p>
                        <p className="text-sm text-gray-500">Cant: {product.quantity}</p>
                    </div>
                    <p className="font-semibold text-gray-700">${(product.price * product.quantity).toFixed(2)}</p>
                </div>
            ))
        )}
    </div>
);

// payment-cart: Obtiene el costo total y envío
const PaymentSummary = ({ products, shipping }: { products: Product[], shipping: number }) => {
    // Calculamos el subtotal directamente usando reduce
    const subtotal = products.reduce((acc, curr) => acc + (curr.price * curr.quantity), 0);
    const total = subtotal + shipping;

    return (
        <div className="bg-gray-50 p-6 rounded-lg border border-gray-100">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Resumen de Pago</h2>
            <div className="flex justify-between text-gray-600 mb-2">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-600 mb-4 border-b pb-4">
                <span>Envío</span>
                <span>${shipping.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-lg font-bold text-gray-900 mb-6">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
            </div>
            <button className="w-full bg-black text-white py-3 rounded-md font-medium hover:bg-gray-800 transition-colors">
                Proceder al Pago
            </button>
        </div>
    );
};

// info-cart: Speech sobre demoras
const ShippingInfo = () => (
    <div className="bg-blue-50 p-4 rounded-lg border border-blue-100 text-sm text-blue-600">
        <div className="flex items-start gap-2">
            <svg className="w-5 h-5 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            <p>
                <strong>Información de envío:</strong> Debido a la alta demanda, nuestros envíos estándar están demorando entre <span className="font-semibold">3 y 5 días hábiles</span>. Agradecemos tu paciencia.
            </p>
        </div>
    </div>
);

export default function ShoppingCartPage() {
    // Aquí es donde "obtenemos" la información. 
    // Podrías usar un hook de SWR/React Query o un useEffect si llamas a una API.
    const products = mockProducts;

    return (
        <div className="max-w-6xl mx-auto p-4 md:p-8 font-sans">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Sección izquierda: Lista de productos (Toma 2/3 del espacio) */}
                <div className="lg:col-span-2">
                    <ProductList products={products} />
                </div>

                {/* Sección derecha: Pagos e Información (Toma 1/3 del espacio) */}
                <div className="flex flex-col gap-6 lg:col-span-1">
                    <div>
                        <PaymentSummary products={products} shipping={SHIPPING_COST} />
                    </div>

                    <div>
                        <ShippingInfo />
                    </div>
                </div>

            </div>
        </div>
    );
}