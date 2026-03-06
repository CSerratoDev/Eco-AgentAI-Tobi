import { IconType } from "react-icons"

export type navType = {
    title: string,
    href: string,
}

export type navShop = navType & {
    icon: IconType,
}
