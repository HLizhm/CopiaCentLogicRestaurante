import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import DashboardLayout from '../../componentes/DashboardLayout/DashboardLayout.jsx';
import { CreateStaffForm } from '../../componentes/CreateStaffForm/CreateStaffForm.jsx';
import { CustomButton } from '../../componentes/CustomButton/CustomButton.jsx';
import { LoadingSpinner } from '../../componentes/LoadingSpinner/LoadingSpinner.jsx';
import axios from 'axios';
import './StaffManagement.css';

export const StaffManagement = () => {
    const { user } = useSelector((state) => state.auth);
    const [showCreateForm, setShowCreateForm] = useState(false);
    const [staff, setStaff] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Verificar que solo owners puedan acceder
    if (user?.role !== 'owner') {
        return (
            <DashboardLayout title="Acceso Denegado">
                <div className="access-denied">
                    <h2>Acceso Denegado</h2>
                    <p>Solo los propietarios pueden gestionar personal.</p>
                </div>
            </DashboardLayout>
        );
    }

    const fetchStaff = async () => {
        try {
            setLoading(true);
            const token = localStorage.getItem('token');
            const response = await axios.get(
                'http://localhost:5000/api/v1/staff',
                {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                }
            );
            setStaff(response.data.data || []);
        } catch (error) {
            setError(error.response?.data?.message || 'Error al cargar personal');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStaff();
    }, []);

    const handleStaffCreated = (newStaff) => {
        setStaff(prev => [...prev, newStaff]);
        setShowCreateForm(false);
    };

    const deleteStaff = async (staffId) => {
        if (!confirm('¿Estás seguro de eliminar este miembro del personal?')) {
            return;
        }

        try {
            const token = localStorage.getItem('token');
            await axios.delete(
                `http://localhost:5000/api/v1/staff/${staffId}`,
                {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                }
            );
            setStaff(prev => prev.filter(s => s.id !== staffId));
        } catch (error) {
            alert(error.response?.data?.message || 'Error al eliminar personal');
        }
    };

    const getRoleDisplay = (role) => {
        const roleMap = {
            'gerente': 'Gerente',
            'cajero': 'Cajero', 
            'mesero': 'Mesero'
        };
        return roleMap[role] || role;
    };

    return (
        <DashboardLayout title="Gestión de Personal">
            <div className="staff-management">
                <div className="staff-management-header">
                    <h2>Personal del Restaurante</h2>
                    <CustomButton
                        text={showCreateForm ? 'Cancelar' : 'Crear Personal'}
                        action={() => setShowCreateForm(!showCreateForm)}
                        extraClass={showCreateForm ? 'secondary' : 'primary'}
                    />
                </div>

                {showCreateForm && (
                    <div className="create-staff-section">
                        <CreateStaffForm
                            restaurantId={user.restaurantId}
                            onSuccess={handleStaffCreated}
                        />
                    </div>
                )}

                <div className="staff-list-section">
                    {loading ? (
                        <LoadingSpinner />
                    ) : error ? (
                        <div className="error-message">{error}</div>
                    ) : (
                        <div className="staff-list">
                            {staff.length === 0 ? (
                                <div className="no-staff">
                                    <p>No hay personal registrado</p>
                                </div>
                            ) : (
                                <div className="staff-grid">
                                    {staff.map((member) => (
                                        <div key={member.id} className="staff-card">
                                            <div className="staff-info">
                                                <h3>{member.name}</h3>
                                                <p className="staff-email">{member.email}</p>
                                                <p className="staff-role">{getRoleDisplay(member.role)}</p>
                                                <p className={`staff-status ${member.isActive ? 'active' : 'inactive'}`}>
                                                    {member.isActive ? 'Activo' : 'Inactivo'}
                                                </p>
                                            </div>
                                            <div className="staff-actions">
                                                <CustomButton
                                                    text="Eliminar"
                                                    action={() => deleteStaff(member.id)}
                                                    extraClass="danger small"
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </DashboardLayout>
    );
};
