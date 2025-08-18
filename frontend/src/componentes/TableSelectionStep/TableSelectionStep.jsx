import './TableSelectionStep.css';
import { fetchTables } from '../../stores/tablesStore';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { GridLoadingSkeleton } from '../GridLoadingSkeleton/GridLoadingSkeleton';
import { TableCard } from '../TableCard/TableCard';
import { ErrorHandler } from '../ErrorHandler/ErrorHandler';

export const TableSelectionStep = ({changeStep, getExtraData}) => {

  const dispatch = useDispatch();
  const { token } = useSelector(state => state.auth);
  const { tables, isLoading, error } = useSelector(state => state.tables);
  const availableTables = {status: 'disponible'};

  useEffect(() => {
    if (token) {
      dispatch(fetchTables({token, filter:availableTables}));
    }
  }, [dispatch, token])

  if (isLoading) {
    return <GridLoadingSkeleton />
  }

  if (error) {
    return <ErrorHandler errorMessage={error} />
  }

  return (
    <div className='table-selection-grid'>
      {tables.map((table, index) =>
        <TableCard type='secondary' tableData={table} key={'table-'+index} changeStep={changeStep} getExtraData={getExtraData} />)}
    </div>
  )
}
