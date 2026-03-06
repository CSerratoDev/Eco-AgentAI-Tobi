'use client'
import Link from "next/link";
import { useEffect, useState } from "react"
import { IoCubeOutline, IoMenu } from "react-icons/io5";
import { MdPayment } from "react-icons/md";
import { RiShieldLine, RiShoppingCartLine } from "react-icons/ri";
import { navShop } from "../dataTypes/navegation";

const navShopList : navShop[] = [
    { title: 'Legal', href: '/legal', icon: RiShieldLine},
    { title: 'Carrito', href: '/shopping-cart', icon: RiShoppingCartLine },
    { title: 'Pagar', href: '/checkout', icon: MdPayment},
]

export default function Header() {
    const [getNavShopList, setNavShopList] = useState<navShop[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setNavShopList(navShopList);
            } catch(error) {
                console.error('Error al cargar la navegacion. Error: ', error)
            } finally {
                setIsLoading(false);
            }
        };

        fetchData();
    }, []);

    return (
        <header className="header-tobi">
            <div className="hidden md:flex md:gap-4">
                <IoCubeOutline size={24} />
                <Link href='/' className="font-semibold">Eco-Tobi</Link>
            </div>
            <div className="md:hidden">
                <IoMenu size={24}/>
            </div>
            <div className="flex gap-4">
            {!isLoading && navShopList.map((item, index)=> {
                const Icon = item.icon;
                return (
                    <Link key={index} href={item.href} title={item.title}>
                        <Icon size={24}/>
                    </Link>
                )
            })}
            </div>
        </header>
    )
}