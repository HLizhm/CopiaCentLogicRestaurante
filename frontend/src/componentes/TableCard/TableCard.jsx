import { MdOutlineOutbox, MdAddCircleOutline, MdError } from 'react-icons/md';
import { CustomButton } from '../CustomButton/CustomButton';
import { TableStatusModal } from '../TableStatusModal/TableStatusModal';
import { MdMood } from 'react-icons/md';;
import './TableCard.css';
import { useState } from 'react';

export const TableCard = ({ type, tableData, getExtraData, changeStep }) => {

    // Info modal for the primary table cards
    const [isOpen, setIsOpen] = useState(false);
    const closeModal = () => {
        setIsOpen(false);
    }
    const openModal = () => {
        setIsOpen(true);
    }

    if (type === 'primary') {
        return (
            <>
                <div className={`table-card primary ${tableData.status}`}>
                    <div className='table-info' onClick={openModal}>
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
                <TableStatusModal tableData={tableData} isOpen={isOpen} onClose={closeModal} />
            </>
        )
    } else if (type === 'secondary') {
        return (
            <div className={`table-card secondary ${tableData.status}`} onClick={() => {
                getExtraData({ table: tableData });
                changeStep('orderSelectionStep')
            }}>
                <div className='table-info'>
                    <span>Mesa {tableData.number}</span>
                    <span>{tableData.status}</span>
                </div>
                <div className='table-card__icon'>
                    <MdMood />
                </div>
            </div>
        )
    }
}