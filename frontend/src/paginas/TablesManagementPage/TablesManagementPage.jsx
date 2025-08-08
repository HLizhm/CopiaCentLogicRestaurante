import SideBar from '../../componentes/SideBar/SideBar';
import { TableGrid } from '../../componentes/TableGrid/TableGrid';
import { CustomButton } from '../../componentes/CustomButton/CustomButton';
import { MdAddCircleOutline } from 'react-icons/md';
import './TablesManagementPage.css';
import { TableFilters } from '../../componentes/TableFilters/TableFilters';
import { useSelector } from 'react-redux';
import { CreateTableModal } from '../../componentes/CreateTableModal/CreateTableModal';

const TablesManagementPage = () => {

    const { user } = useSelector(state => state.auth);

    const displayCreateModal = () => {
        const createTableModal = document.querySelector('.form-modal-container')
        createTableModal.classList.toggle('active');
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
                        action={displayCreateModal} />}
                <CreateTableModal />
            </main>
        </div>
    )
}

export default TablesManagementPage;