import img1 from '../assets/1.jpg';
import img2 from '../assets/2.jpg';
import img3 from '../assets/3.jpg';
import type { StaticImageData } from 'next/image';

interface SlideInterface {
    id: number;
    title: string;
    offer: string;
    button1: string;
    button2: string;
    img: StaticImageData;
}

export const sliderData: SlideInterface[] = [
    {
        id: 1,
        title: 'Experiencia de compra con un Agente AI',
        offer: 'Código Abierto',
        button1: 'Ver más',
        button2: 'Documentación',
        img: img1,
    },
    {
        id: 2,
        title: 'El mejor servicio para Vendedores',
        offer: '950USD',
        button1: 'Solicitar info',
        button2: 'Ver plan de pago',
        img: img2,
    },
    {
        id: 3,
        title: 'El terror de los Ecommerce',
        offer: 'No hay excusas para ser el mejor',
        button1: 'Comprar',
        button2: 'Ver más',
        img: img3,
    }
];
