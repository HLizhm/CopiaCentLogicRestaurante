import { Button, Tooltip } from "@heroui/react";

export default function ToggleButton({ collapsed, onToggle, firstText, secondText, firstIcon: FirstIcon, secondIcon: SecondIcon }) {
    return (
        <Tooltip
            content={collapsed ? firstText : secondText}
            placement="bottom"
        >
            <Button
                className="text-white bg-[#5D6363]"
                variant="flat"
                isIconOnly
                onPress={onToggle}
            >
                {collapsed ?
                    (FirstIcon && <FirstIcon size={20} />) :
                    (SecondIcon && <SecondIcon size={20} />)
                }
            </Button>
        </Tooltip>
    );
}
