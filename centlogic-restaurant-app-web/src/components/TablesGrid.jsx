import CardTable from "./card-table/CardTable";
import { listTables as tables} from "../mock/listTables";

export default function TablesGrid() {
    return (
        <section className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {tables.map((table) =>
                <CardTable
                    key={table.id}
                    table={table}
                />
            )}
        </section>
    );
}
