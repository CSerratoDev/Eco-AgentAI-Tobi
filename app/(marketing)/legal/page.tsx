export default function LegalPage() {
    return (
        <div className="legal">
            <h1 className="font-bold text-lg text-center md:text-justify md:text-2xl">POLÍTICA DE DEVOLUCIONES Y REEMBOLSOS</h1>
            <p>Conforme a lo establecido por la <strong>Ley Federal de Protección al Consumidor en México</strong>, nuestra empresa garantiza el derecho de revocación dentro de los primeros <strong>5 días hábiles posteriores a la entrega</strong>, siempre que el producto no haya sido utilizado y se conserve en su empaque original sellado.</p>
            <br/>
            <strong>Condiciones de Reembolso</strong>
            <br/>
            <span>1.- El artículo debe presentar defectos de fabricación o no corresponder a las especificaciones de esta nota.</span>
            <br/>
            <span>2.- Los reembolsos se procesarán a través del método de pago original (Stripe/PayPal) en un plazo de 5 a 10 días hábiles tras la validación física de la mercancía.</span>
            <br/>
            <span>3.- No aplican cambios en productos con sellos de garantía rotos o daños por mal uso.</span>
            <br/>
            <p>Para iniciar un proceso, contacte a nuestro soporte técnico con su ID de transacción adjunto.</p>
        </div>
    )
}