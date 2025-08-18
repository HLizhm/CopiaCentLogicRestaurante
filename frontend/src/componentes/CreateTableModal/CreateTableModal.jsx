import { createTable } from '../../stores/tablesStore';
import { useDispatch, useSelector } from 'react-redux';
import { createTableSchema } from '../../schemas/createTableSchema';
import { Formik, Form, ErrorMessage } from 'formik';
import { FormInput } from '../Inputs/FormInput';
import './CreateTableModal.css';
import { CustomButton } from '../CustomButton/CustomButton';
import { Modal } from '../Modal/Modal';

export const CreateTableModal = ({ isOpen, onClose }) => {

    const tableStatusOptions = [
        {value: '', label: ''},
        {value: 'disponible', label:'Disponible'},
        {value: 'mantenimiento', label: 'Mantenimiento'},
    ]

    const dispatch = useDispatch();
    const { token } = useSelector(state => state.auth);

    const handleSubmit = async (values) => {
        dispatch(createTable({ token, body: values }));
        onClose();
    }

    return (
        <Formik
            validationSchema={createTableSchema}
            initialValues={{
                capacity: '',
                number: '',
                status: '',
            }}
            onSubmit={handleSubmit}
        >
            {() => {
                return (
                    <Modal isOpen={isOpen} onClose={onClose}>
                        <Form className='create-form'>
                            <span>Datos de la mesa</span>
                            <div className='create-form__errors'>
                                <ErrorMessage component={'span'} name='status' />
                                <ErrorMessage component={'span'} name='number' />
                                <ErrorMessage component={'span'} name='capacity' />
                            </div>
                            <FormInput
                                placeholder="ESTADO"
                                name="status"
                                id="status"
                                type='select'
                                options={tableStatusOptions}
                            />
                            <FormInput
                                placeholder="NUMERO"
                                name="number"
                                id="number"
                                type='number'
                            />
                            <FormInput
                                placeholder="CAPACIDAD"
                                name="capacity"
                                id="capacity"
                                type='number'
                            />
                            <CustomButton text="Crear" extraClass='create-form__submit-button' type='submit'/>
                        </Form>
                    </Modal>
                )
            }}
        </Formik>
    )
}
