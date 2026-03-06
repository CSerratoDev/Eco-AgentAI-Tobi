'use client'
import Link from "next/link"
import { useEffect, useState } from "react";
import { navType } from "../dataTypes/navegation";

const navList: navType[] = [
    { title: 'Catalógo', href: '/inventory' },
    { title: 'Promociones', href: '/offers' },
    { title: 'Acerca de Nosotros', href: '/about' },
]

export default function Nav() {
    const [getNavList, setNavList] = useState<navType[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setNavList(navList);
            } catch (error) {
                console.error('Error al cargar la navegacion. Error: ', error)
            } finally {
                setIsLoading(false);
            }
        };

        fetchData();
    }, []);

    return (
        <nav className="nav-tobi">
            <div className="hidden md:flex md:gap-4">
                {!isLoading && navList.map((item, index) => {
                    return (
                        <Link key={index} href={item.href} title={item.title}>
                            <span>{item.title}</span>
                        </Link>
                    )
                })}
            </div>
        </nav>
    )
}