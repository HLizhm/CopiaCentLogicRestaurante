import SideBar from '../../componentes/SideBar/SideBar';
import { TableGrid } from '../../componentes/TableGrid/TableGrid';
import { CustomButton } from '../../componentes/CustomButton/CustomButton';
import { MdAddCircleOutline } from 'react-icons/md';
import './TablesManagementPage.css';
import { TableFilters } from '../../componentes/TableFilters/TableFilters';
import { useSelector } from 'react-redux';
import { CreateTableModal } from '../../componentes/CreateTableModal/CreateTableModal';
import { useState } from 'react';

const TablesManagementPage = () => {
    const [openModal, setOpenModal] = useState(false);

    const { user } = useSelector(state => state.auth);

    const openCreateModal = () => {
        setOpenModal(true);
    }

    const closeCreateModal = () => {
        setOpenModal(false);
    }

    return (
        <div className='tables-management-page'>
            <SideBar />
            <main className='tables-management-page__main'>
                <TableFilters />
                <TableGrid />
                {user.role === 'gerente' &&
                    <CustomButton
                        icon={<MdAddCircleOutline />}
                        extraClass='tables-management-page__add-table-button'
                        action={openCreateModal} />}
                <CreateTableModal isOpen={openModal} onClose={closeCreateModal} />
            </main>
        </div>
    )
}

export default TablesManagementPage;