import ItemWithTooltip from "./ItemWithTooltip";

import { buttonStyles } from "../ui/buttonStyles";
import { arrowLeftIcon } from "../constants/icons";

import useNavigation from "../hooks/useNavigation";

export default function HeaderLayout({ header }) {
    const isNested = header?.isNested;
    const { navigateBack } = useNavigation();
    return (
        <div className="flex flex-row items-center p-6 pb-0 max-w-7xl mx-auto gap-8">
            {isNested && (
                <ItemWithTooltip
                    onPress={navigateBack}
                    className={buttonStyles.base}
                    tooltipContent="Regresar"
                    placement="bottom"
                    isIconOnly
                    icon={arrowLeftIcon}
                />
            )}
            <div className="flex flex-col gap-3">
                <h1 className="text-3xl text-[#5D6363] font-bold">{header.title}</h1>
                <p className="text-[#5D6363] font-normal text-md">{header.description}</p>
            </div>
        </div>
    )
}