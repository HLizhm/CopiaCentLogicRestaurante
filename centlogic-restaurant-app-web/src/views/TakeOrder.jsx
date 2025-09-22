import { optionFilters as filters } from "../constants/optionFilters";
// Hooks
import useHeaderEffect from "../hooks/useHeaderEffect";

// Components
import GeneralFilter from "../components/GeneralFilter";
import ItemWithTooltip from "../components/ItemWithTooltip";
import QuickActions from "../components/QuickActions";
import TablesGrid from "../components/TablesGrid";


// Constants
import { addIcon } from "../constants/icons";

export default function TakeOrder() {
    useHeaderEffect({
        title: "Tomar Orden",
        description: "Seleccione una mesa para comenzar"
    });

    return (
        <div className="flex flex-col p-6 max-w-7xl mx-auto">
            <div className="w-full flex justify-end gap-x-2 items-center">
                <QuickActions />
                <GeneralFilter
                    className="w-full flex justify-end sm:w-40"
                    arialLabel="Selecciona un filtro"
                    optionFilters={filters}
                />

            </div>

            <TablesGrid />

            <div className="fixed bottom-6 right-6 z-50">
                <ItemWithTooltip
                    size="lg"
                    id="confirm-order"
                    label="Agregar mesa"
                    icon={addIcon}
                    className="ml-2 bg-[#9ED48F] text-[#5D6363] font-medium data-[hover=true]:bg-[#9ED48F]"
                    placement="top"
                />
            </div>
        </div>
    );
}