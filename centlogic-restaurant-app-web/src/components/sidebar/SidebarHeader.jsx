import { Image } from "@heroui/react";
import logoImage from "./../../assets/imgs/logo-centlogic.png";
export default function SidebarHeader() {
    return (
        <div className="flex items-center justify-center">
            <Image
                alt="Logo de Centlogic"
                width={150}
                src={logoImage} />
        </div>
    )
}