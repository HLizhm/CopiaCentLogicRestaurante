import { Tooltip } from "@heroui/react";
import { Button } from "@heroui/react";
export default function ItemWithTooltip({
    id,
    label,
    icon: Icon,
    className = "",
    isIconOnly = false,
    placement,
    onPress,
    tooltipContent,
    size,
}) {
    return isIconOnly ?
        (
            <Tooltip key={id} content={tooltipContent} placement={placement} delay={300}>
                <Button
                    size={size}
                    variant="light"
                    isIconOnly
                    startContent={Icon ? <Icon size={20} /> : null}
                    onPress={onPress}
                    className={`transform hover:scale-[1.02] ${className}`}
                />
            </Tooltip>
        ) :
        (
            <Button
                size={size}
                key={id}
                variant="light"
                className={`duration-200 transform hover:scale-[1.02] ${className}`}
                onPress={onPress}
                startContent={Icon ? <Icon size={20} /> : null}
            >
                {label}
            </Button>
        );
}
