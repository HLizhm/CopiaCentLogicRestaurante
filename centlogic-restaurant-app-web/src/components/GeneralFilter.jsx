import { Filter } from "lucide-react"
import { Select, SelectItem } from "@heroui/react"
export default function GeneralFilter({ optionFilters, arialLabel = "Filter options", className, value, onChange, placeholder }) {
    return (
        <Select
            className={className}
            size="sm"
            aria-label={arialLabel}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            startContent={<Filter size={18} />}
        >
            {optionFilters.map((filter) => (
                <SelectItem
                    key={filter.key}
                    value={filter.key}
                    aria-label={filter.label}
                >
                    {filter.label}
                </SelectItem>
            ))}
        </Select>
    )
}