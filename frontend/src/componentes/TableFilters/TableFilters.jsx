import { CustomButton } from '../CustomButton/CustomButton';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import { fetchTables } from '../../stores/tablesStore';
import './TableFilters.css';

const tableStatus = [
    { value: 'todos', label: 'Todos' },
    { value: 'disponible', label: 'Disponible' },
    { value: 'mantenimiento', label: 'Mantenimiento' },
    { value: 'reservada', label: 'Reservada' },
    { value: 'ocupada', label: 'Ocupada' },
]

export const TableFilters = () => {
    const dispatch = useDispatch();
    const [filters, setFilters] = useState({
        status: 'todos',
        capacity: '',
    });
    const { token } = useSelector(state => state.auth);

    useEffect(() => {
        const handler = setTimeout(() => {
            const apiFilter = {};
            if (filters.status && filters.status !== 'todos') {
                apiFilter.status = filters.status;
            }
            if (filters.capacity && !isNaN(filters.capacity)) {
                apiFilter.capacity = Number(filters.capacity);
            }
            dispatch(fetchTables({token, filter: apiFilter}))
        }, 500);
        return () => {
            clearTimeout(handler);
        };
    }, [filters, dispatch, token]);

    const handleStatusClick = (status) => {
        setFilters(prevFilters => ({
            ...prevFilters,
            status: status
        }));
    };

    const handleCapacityChange = (e) => {
        const capacityValue = e.target.value;
        setFilters(prevFilters => ({
            ...prevFilters,
            capacity: capacityValue
        }));
    };

    return (
        <div className='table-management-page__filters'>
            <span className='filters__span'>Filtrar</span>
            <div className='filters__wrapper'>
                <ul className='filters__ul'>
                    {tableStatus.map(status =>
                        <li className='filters__li' key={`li-` + status.value}>
                            <CustomButton
                                text={status.label}
                                extraClass={`filters__selection-button ${filters.status === status.value ? 'active' : ''}`}
                                key={status.value}
                                action={() => handleStatusClick(status.value)} />
                        </li>
                    )}
                </ul>
                <input type='text' placeholder='Filtrar por Capacidad' className='filters__input' id='filter-input' onChange={handleCapacityChange} />
            </div>
        </div>
    )
}
