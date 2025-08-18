import './TableInfoBlock.css';

const ReservationData = () => {
    <>
        <li className='table-data'>
            <span>HORA DE RESERVACIÓN: {tableData.reservationTime}</span>
        </li>
        <li className='table-data'>
            <span>RESERVÓ: {tableData.reservationCustomer?.name}</span>
        </li>
    </>
}

export const TableInfoBlock = ({ tableData }) => {
    return (
        <div className='table-info-container'>
            <ul className="table-info__ul">
                <li className='table-data'>
                    <span>MESA NO.{tableData.number}</span>
                </li>
                <li className='table-data'>
                    <span>CAPACIDAD: {tableData.capacity}</span>
                </li>
                <li className='table-data'>
                    <span>ESTADO: {tableData.status}</span>
                </li>
                <li className='table-data'>
                    <span>UBICACIÓN: {tableData.location}</span>
                </li>
                {tableData.status === 'reservada' && <ReservationData />}
            </ul>
        </div>
    )
}
