import ItemWithTooltip from "./ItemWithTooltip";
import { quickActionsTakeOrder } from "../constants/quickActionsTakeOrder";
import { buttonStyles } from "../ui/buttonStyles";
import { Link } from "@heroui/react";

export default function QuickActions() {
    return (
        <>
            {quickActionsTakeOrder.map((action) => (
                <Link key={action.id} href={action.linkTo}>
                    <ItemWithTooltip
                        key={action.id}
                        id={action.id}
                        label={action.title}
                        icon={action.icon}
                        className={buttonStyles.base}
                        placement={action.placement}
                    />
                </Link>
            ))}
        </>
    );
}
