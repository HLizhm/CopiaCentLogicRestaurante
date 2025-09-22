import { Pagination, TableBody, TableCell, TableColumn, TableHeader, TableRow, Table, getKeyValue } from "@heroui/react";
import ItemWithTooltip from "./ItemWithTooltip";

export default function AppTable({
    columns,
    rows,
    keyField = "key",
    arialLabel,
    className,
    emptyStateMessage,
    actions = [], // Array de acciones personalizadas
    showActions = true // Prop para mostrar/ocultar columna de acciones
}) {
    // Solo agregar la columna de acciones si showActions es true y hay acciones
    const tableColumns = showActions && actions.length > 0 
        ? [...columns, { key: "actions", title: "Acciones" }]
        : columns;

    const renderCell = (item, columnKey) => {
        if (columnKey === "actions") {
            return (
                <div className="flex items-center gap-2 justify-center">
                    {actions.map((action) => (
                        <ItemWithTooltip
                            key={action.key}
                            tooltipContent={action.tooltipContent}
                            className={action.className}
                            isIconOnly={action.isIconOnly}
                            size={action.size || "sm"}
                            icon={action.icon}
                            onPress={() => action.onPress && action.onPress(item)}
                            href={action.href ? action.href(item) : undefined}
                        />
                    ))}
                </div>
            );
        }
        return getKeyValue(item, columnKey);
    };

    return (
        <Table
            aria-label={arialLabel}
            className={className}
            bottomContent={
                rows.length > 0 ? (
                    <div className="flex w-full justify-center">
                        <Pagination
                            showControls
                            classNames={{
                                cursor: "bg-[#5D6363]",
                            }}
                            isCompact
                            pages={5}
                            total={50}
                        />
                    </div>
                ) : null
            }
        >
            <TableHeader columns={tableColumns}>
                {(column) => (
                    <TableColumn
                        key={column.key}
                        className={`text-left ${column.key === "actions" ? "text-center" : ""}`}
                    >
                        {column.title}
                    </TableColumn>
                )}
            </TableHeader>
            <TableBody
                items={rows}
                emptyContent={emptyStateMessage || "No hay datos para mostrar"}
            >
                {(item) => (
                    <TableRow key={item[keyField]}>
                        {(columnKey) => (
                            <TableCell className={columnKey === "actions" ? "text-center" : ""}>
                                {renderCell(item, columnKey)}
                            </TableCell>
                        )}
                    </TableRow>
                )}
            </TableBody>
        </Table>
    );
}