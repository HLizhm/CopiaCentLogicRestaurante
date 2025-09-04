import { quickActions } from "../../constants/quickActions"
import ItemWithTooltip from "../ItemWithTooltip"
import ProfileWithDropdown from "../ProfileWithDropdown"
import Separator from "../Separator"

export default function NavbarActions({ className }){
    return(
        <div className={className}>
            {quickActions.map((action) => (
                <ItemWithTooltip
                    className="bg-[#5D6363] data-[hover=true]:bg-[#4a5050] hover:text-[#9ED48F] text-white"
                    isIconOnly
                    key={action.id}
                    label={action.title}
                    icon={action.icon}
                    tooltipContent={action.tooltipContent}
                    placement="bottom"
                />
            ))}

            <Separator />

            <ProfileWithDropdown
                user={{
                    name: "John Doe",
                    waiterNumber: "12345",
                    profilePic: "https://example.com/avatar.jpg"
                }}
            />
            
        </div>
    )
}