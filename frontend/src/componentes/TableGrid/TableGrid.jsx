import './TableGrid.css';
import { TableCard } from '../TableCard/TableCard';
import { useSelector, useDispatch } from 'react-redux';
import { fetchTables } from '../../stores/tablesStore';
import { useEffect } from 'react';
import { ErrorHandler } from '../ErrorHandler/ErrorHandler';
import { GridLoadingSkeleton } from '../GridLoadingSkeleton/GridLoadingSkeleton';

export const TableGrid = () => {
    const dispatch = useDispatch();
    const { token } = useSelector(state => state.auth);
    const { tables, isLoading, error } = useSelector((state) => state.tables);

    useEffect(() => {
        if (token) {
            dispatch(fetchTables({token}));
        }
    }, [dispatch, token]);

    if (isLoading) {
        return <GridLoadingSkeleton />
    }

    if (error) {
        return <ErrorHandler errorMessage={error} />
    }

    return (
        <div className="tables-management-page__grid ">
            {tables.map(table => <TableCard
            key={table._id} 
            type='primary'
            tableData={table}/>)}
        </div>
    )
}
