import useHeaderEffect from "../hooks/useHeaderEffect"
import { Tab, Tabs, DatePicker } from "@heroui/react"
import AppTable from "../components/AppTable"
import SearchInput from "../components/SearchInput"
import GeneralFilter from "../components/GeneralFilter"
import ItemWithTooltip from "../components/ItemWithTooltip"
import { CirclePlus } from "lucide-react"
import { buttonStyles } from "../ui/buttonStyles"
import { getTableActionsSupply } from "../utils/getTableActionsSupply"
import { getTableColumnsSupply } from "../utils/getTableColumnsSupply"
import { supplyData } from "../mock/supplyData"
import { getTableColumnsProducts } from "../utils/getTableColumnsProducts"
import { getTableProductsActions } from "../utils/getTableProductsActions"
import { productsData } from "../mock/productsData"
import { getTableColumnsDiscounts } from "../utils/getTableColumnsDiscounts"
import { getTableActionsDiscounts } from "../utils/getTableActionsDiscounts"
import { discountsData } from "../mock/discountsData"
import { wasteDate } from "../mock/wasteData"
import { getTableColumnsWaste } from "../utils/getTableColumnsWaste"
import { getTableActionsWaste } from "../utils/getTableActionsWaste"


export default function Products() {
    useHeaderEffect({
        title: 'Productos',
        description: 'Gestiona los productos del restaurante, incluyendo categorías, precios e inventario.',
    })
    const actionsSupply = getTableActionsSupply()
    const columnsSupply = getTableColumnsSupply();
    const columnsProducts = getTableColumnsProducts();
    const actionsProducts = getTableProductsActions();
    const columnsDiscounts = getTableColumnsDiscounts();
    const actionsDiscounts = getTableActionsDiscounts();
    const columnsWaste = getTableColumnsWaste();
    const actionsWaste = getTableActionsWaste();

    return (
        <div className="flex flex-col p-6 max-w-7xl mx-auto">
            <Tabs fullWidth aria-label="Products Tabs">
                <Tab key="insumos" title="Insumos">
                    <div className="flex justify-between items-center mb-4">
                        <SearchInput
                            placeholder={"Buscar insumo..."}
                            className="w-80"
                        />
                        <div className="flex gap-3 items-center">
                            <GeneralFilter
                                placeholder={"Filtrar insumos por unidad de medida..."}
                                arialLabel="Selecciona un filtro"
                                optionFilters={[]}
                                className="w-84"
                            />
                            <ItemWithTooltip
                                id="add-supply"
                                label="Agregar Insumo"
                                icon={CirclePlus}
                                className={buttonStyles.base}
                                tooltipContent={"Agregar nuevo insumo"}
                            />
                        </div>
                    </div>
                    <AppTable
                        emptyStateMessage={"No hay insumos disponibles."}
                        columns={columnsSupply}
                        ariaLabel={"Lista de insumos"}
                        rows={supplyData}
                        showActions={true}
                        actions={actionsSupply}
                    />
                </Tab>
                <Tab key="productos" title="Productos">
                    <div className="flex justify-between items-center mb-4">
                        <SearchInput
                            placeholder={"Buscar productos..."}
                            className="w-80"
                        />
                        <div className="flex gap-3 items-center">
                            <GeneralFilter
                                placeholder={"Filtrar productos por estado..."}
                                arialLabel="Selecciona un filtro"
                                optionFilters={[]}
                                className="w-84"
                            />
                            <ItemWithTooltip
                                id="add-product"
                                label="Agregar Producto"
                                icon={CirclePlus}
                                className={buttonStyles.base}
                                tooltipContent={"Agregar nuevo insumo"}
                            />
                        </div>
                    </div>
                    <AppTable
                        emptyStateMessage={"No hay productos disponibles."}
                        columns={columnsProducts}
                        ariaLabel={"Lista de productos"}
                        rows={productsData}
                        showActions={true}
                        actions={actionsProducts}
                    />
                </Tab>
                <Tab key="discounts" title="Promociones">
                    <div className="flex justify-between items-center mb-4">
                        <SearchInput
                            placeholder={"Buscar promociones..."}
                            className="w-80"
                        />

                        <div className="flex gap-3 items-center">
                            <GeneralFilter
                                placeholder={"Filtrar promociones por estado..."}
                                arialLabel="Selecciona un filtro"
                                optionFilters={[]}
                                className="w-84"
                            />
                            <ItemWithTooltip
                                id="add-promotion"
                                label="Agregar promoción"
                                icon={CirclePlus}
                                className={buttonStyles.base}
                                tooltipContent={"Agregar nueva promoción"}
                            />
                        </div>
                    </div>
                    <AppTable
                        emptyStateMessage={"No hay promociones disponibles."}
                        columns={columnsDiscounts}
                        ariaLabel={"Lista de promociones"}
                        rows={discountsData}
                        showActions={true}
                        actions={actionsDiscounts}
                    />
                </Tab>
                <Tab key="waste" title="Merma">
                    <div className="flex justify-between items-center mb-4">
                        <SearchInput
                            placeholder={"Buscar insumo..."}
                            className="w-80"
                        />
                        <div className="flex gap-3 items-center">
                            <DatePicker
                                label="Busca una fecha de registro de merma"
                                className="w-64"
                            />
                            <ItemWithTooltip
                                id="add-waste"
                                label="Registrar merma"
                                icon={CirclePlus}
                                className={buttonStyles.base}
                                tooltipContent={"Registrar nueva merma"}
                            />
                        </div>
                    </div>
                    <AppTable
                        emptyStateMessage={"No hay registros de merma disponibles."}
                        columns={columnsWaste}
                        ariaLabel={"Lista de merma"}
                        rows={wasteDate}
                        showActions={true}
                        actions={actionsWaste}
                    />
                </Tab>

            </Tabs>
        </div>
    )
}
