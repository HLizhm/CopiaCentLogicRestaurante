import { useState, useMemo } from "react"
import { DatePicker } from "@heroui/react"
import { Calendar, Download } from "lucide-react"
import AppTable from "../components/AppTable"
import ItemWithTooltip from "../components/ItemWithTooltip"
import { buttonStyles } from "../ui/buttonStyles"
import useHeaderEffect from "../hooks/useHeaderEffect"
import { getTableTipsColumns } from "../utils/getTableTipsColumns"
import { tipsData } from "../mock/tipsData"
import SearchInput from "../components/SearchInput"
import GeneralFilter from "../components/GeneralFilter"

export default function TipsSummary() {
    const [startDate, setStartDate] = useState(null)
    const [endDate, setEndDate] = useState(null)
    const [filteredData, setFilteredData] = useState(tipsData)

    const columns = getTableTipsColumns()

    useHeaderEffect({
        title: "Resumen de propinas",
        description: "Visualiza y gestiona las propinas recibidas por el personal.",
        isNested: false
    })

    const handleDateFilter = () => {
        if (!startDate || !endDate) {
            setFilteredData(tipsData)
            return
        }

        const filtered = tipsData.filter(tip => {
            const tipDate = new Date(tip.date)
            const start = new Date(startDate.toString())
            const end = new Date(endDate.toString())
            return tipDate >= start && tipDate <= end
        })
        setFilteredData(filtered)
    }

    const clearDateFilter = () => {
        setStartDate(null)
        setEndDate(null)
        setFilteredData(tipsData)
    }

    // Formatear los datos para mostrar monedas y porcentajes
    const formattedData = useMemo(() => {
        return filteredData.map(tip => ({
            ...tip,
            orderTotal: `$${tip.orderTotal.toFixed(2)}`,
            tipAmount: `$${tip.tipAmount.toFixed(2)}`,
            tipPercentage: `${tip.tipPercentage}%`,
            status: tip.status
        }))
    }, [filteredData])

    return (
        <div className="flex flex-col p-6 max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-4">
                <SearchInput
                    placeholder="Buscar en historial de propinas..."
                    className="w-80"
                />
                <div className="flex gap-3 items-center">
                    <GeneralFilter
                        placeholder="Filtrar por mesero..."
                        ariaLabel="Selecciona un mesero"
                        optionFilters={[
                            { key: "carlos", label: "Carlos González" },
                            { key: "maria", label: "María López" },
                            { key: "luis", label: "Luis Rodríguez" },
                            { key: "ana", label: "Ana Martínez" }
                        ]}
                        className="w-64"
                    />
                    <GeneralFilter
                        placeholder="Filtrar por estado..."
                        ariaLabel="Selecciona un estado"
                        optionFilters={[
                            { key: "recibida", label: "Recibida" },
                            { key: "pendiente", label: "Pendiente" }
                        ]}
                        className="w-48"
                    />
                    <ItemWithTooltip
                        tooltipContent="Exportar reporte de propinas"
                        label="Exportar"
                        icon={Download}
                        className={`${buttonStyles.base} font-medium`}
                    />
                </div>
            </div>

            <div className="flex gap-3 items-center mb-4">
                <DatePicker
                    label="Fecha inicio"
                    value={startDate}
                    onChange={setStartDate}
                    className="w-48"
                    showMonthAndYearPickers
                />
                <DatePicker
                    label="Fecha fin"
                    value={endDate}
                    onChange={setEndDate}
                    className="w-48"
                    showMonthAndYearPickers
                />
                <ItemWithTooltip
                    tooltipContent="Aplicar filtro de fechas"
                    label="Filtrar"
                    icon={Calendar}
                    className={`${buttonStyles.base} font-medium`}
                    onClick={handleDateFilter}
                />
                <ItemWithTooltip
                    tooltipContent="Limpiar filtro de fechas"
                    label="Limpiar"
                    className={`${buttonStyles.secondary} font-medium`}
                    onClick={clearDateFilter}
                />
            </div>

            <AppTable
                emptyStateMessage="No hay propinas registradas en el periodo seleccionado."
                columns={columns}
                ariaLabel="Historial de propinas"
                rows={formattedData}
                showActions={false}
            />
        </div>
    );
}