import { Dropdown, DropdownTrigger, DropdownMenu, User, DropdownItem } from "@heroui/react";
import { HelpCircle, LogOut, Settings, UserIcon } from "lucide-react";


export default function ProfileWithDropdown({ user }) {
    return (
        <>
            <Dropdown
                placement="bottom-end"
            >
                <DropdownTrigger
                    className="flex items-center cursor-pointer p-2 space-x-2 hover:scale-110 transition-transform bg-[#5D6363] rounded-2xl">
                    <User
                        className="text-white font-semibold"
                        classNames={{
                            description: "text-white font-bold"
                        }}
                        as="button"
                        name={user.name}
                        description={user.waiterNumber}
                        avatarProps={{
                            isBordered: true,
                            className: "bg-[#5D6363]",
                            size: "sm",
                            src: user.profilePic,
                            showFallback: true,
                            fallback: <UserIcon className="text-white" />
                        }}
                    />
                </DropdownTrigger>
                <DropdownMenu className="text-[#5D6363]">
                    <DropdownItem 
                        key="profile" 
                        startContent={<UserIcon size={16} />}>
                        Mi perfil
                    </DropdownItem>
                    <DropdownItem 
                        key="settings" 
                        startContent={<Settings size={16} />}>
                        Configuración de cuenta
                    </DropdownItem>
                    <DropdownItem 
                        key="help" 
                        startContent={<HelpCircle size={16} />}>
                        Ayuda y soporte
                    </DropdownItem>
                    <DropdownItem
                        key="logout"
                        className="text-danger"
                        color="danger"
                        startContent={<LogOut size={16} />}
                    >
                        Cerrar sesión
                    </DropdownItem>
                </DropdownMenu>
            </Dropdown>
        </>
    )
}