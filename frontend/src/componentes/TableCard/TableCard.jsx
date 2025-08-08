import { MdOutlineOutbox, MdAddCircleOutline, MdError } from 'react-icons/md';
import { CustomButton } from '../CustomButton/CustomButton';
import { TableStatusModal } from '../TableStatusModal/TableStatusModal';
import './TableCard.css';

export const TableCard = ({ tableData }) => {

    const handleDisplayModal = () => {
        document.querySelector(`.table-${tableData._id}`).classList.toggle('disabled');
    }

    return (
        <>
            <div className={`table-card ${tableData.status}`}>
                <div className='table-info' onClick={handleDisplayModal}>
                    <span>Mesa No.{tableData.number}</span>
                    <span>Capacidad: {tableData.capacity}</span>
                    <span>Estado: {tableData.status}</span>
                    {tableData.status === 'ocupada' && <span>Tiempo Ocupada: 00:00:00</span>}
                </div>
                <div className='table-buttons'>
                    {tableData.status === 'disponible' && <CustomButton icon={<MdOutlineOutbox />} extraClass='table-buttons__print-button' />}
                    {tableData.status !== 'reservada' ?
                        <CustomButton icon={<MdAddCircleOutline />} extraClass='table-buttons__add-button' /> : <CustomButton icon={<MdError />} extraClass='table-buttons__error-button' />}
                </div>
            </div>
            <TableStatusModal tableData={tableData} />
        </>
    )
}