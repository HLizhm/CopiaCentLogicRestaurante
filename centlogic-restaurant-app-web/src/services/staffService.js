import api from './api.js';

class StaffService {
  
  async getStaff(filters = {}) {
    try {
      const params = new URLSearchParams();
      
      if (filters.role) params.append('role', filters.role);
      if (filters.isActive !== undefined) params.append('isActive', filters.isActive);
      if (filters.search) params.append('search', filters.search);
      if (filters.page) params.append('page', filters.page);
      if (filters.limit) params.append('limit', filters.limit);

      const queryString = params.toString();
      const endpoint = `/staff${queryString ? `?${queryString}` : ''}`;
      
      const response = await api.get(endpoint);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async getStaffMember(staffId) {
    try {
      const response = await api.get(`/staff/${staffId}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async createStaffMember(staffData) {
    try {
      const response = await api.post('/staff', staffData);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async updateStaffMember(staffId, updateData) {
    try {
      const response = await api.put(`/staff/${staffId}`, updateData);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async deleteStaffMember(staffId) {
    try {
      const response = await api.delete(`/staff/${staffId}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async updateStaffStatus(staffId, statusData) {
    try {
      const response = await api.patch(`/staff/${staffId}/status`, statusData);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async getStaffSchedule(staffId) {
    try {
      const response = await api.get(`/staff/${staffId}/schedule`);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async updateStaffSchedule(staffId, scheduleData) {
    try {
      const response = await api.put(`/staff/${staffId}/schedule`, scheduleData);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async getStaffPerformanceMetrics(staffId = null, dateRange = {}) {
    try {
      const params = new URLSearchParams();
      if (dateRange.startDate) params.append('startDate', dateRange.startDate);
      if (dateRange.endDate) params.append('endDate', dateRange.endDate);

      const queryString = params.toString();
      const endpoint = staffId 
        ? `/staff/${staffId}/performance${queryString ? `?${queryString}` : ''}`
        : `/staff/performance${queryString ? `?${queryString}` : ''}`;
      
      const response = await api.get(endpoint);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async getStaffStatistics() {
    try {
      const response = await api.get('/staff/statistics');
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  getAvailableRoles() {
    return [
      { value: 'gerente', label: 'Gerente', description: 'Administra operaciones diarias del restaurante' },
      { value: 'mesero', label: 'Mesero/a', description: 'Atiende mesas y toma pedidos' },
      { value: 'cajero', label: 'Cajero/a', description: 'Maneja pagos y facturación' },
      { value: 'cocinero', label: 'Cocinero/a', description: 'Prepara alimentos en la cocina' },
      { value: 'barista', label: 'Barista', description: 'Prepara bebidas y café' },
      { value: 'supervisor', label: 'Supervisor', description: 'Supervisa operaciones por turnos' }
    ];
  }

  getAvailableStatuses() {
    return [
      { value: 'active', label: 'Activo', color: 'success' },
      { value: 'inactive', label: 'Inactivo', color: 'error' },
      { value: 'vacation', label: 'De Vacaciones', color: 'warning' },
      { value: 'sick', label: 'Incapacidad', color: 'info' },
      { value: 'suspended', label: 'Suspendido', color: 'error' }
    ];
  }

  getAvailableShifts() {
    return [
      { value: 'morning', label: 'Mañana', hours: '06:00 - 14:00' },
      { value: 'afternoon', label: 'Tarde', hours: '14:00 - 22:00' },
      { value: 'night', label: 'Noche', hours: '22:00 - 06:00' },
      { value: 'full', label: 'Tiempo Completo', hours: '08:00 - 17:00' },
      { value: 'split', label: 'Partido', hours: '12:00 - 16:00 y 20:00 - 24:00' }
    ];
  }

  getWeekDays() {
    return [
      { value: 'monday', label: 'Lunes', short: 'L' },
      { value: 'tuesday', label: 'Martes', short: 'M' },
      { value: 'wednesday', label: 'Miércoles', short: 'X' },
      { value: 'thursday', label: 'Jueves', short: 'J' },
      { value: 'friday', label: 'Viernes', short: 'V' },
      { value: 'saturday', label: 'Sábado', short: 'S' },
      { value: 'sunday', label: 'Domingo', short: 'D' }
    ];
  }

  formatFullName(staff) {
    if (!staff) return '';
    
    const parts = [];
    if (staff.firstName) parts.push(staff.firstName);
    if (staff.lastName) parts.push(staff.lastName);
    
    return parts.join(' ') || staff.name || 'Sin nombre';
  }

  formatRole(role) {
    const roles = this.getAvailableRoles();
    const foundRole = roles.find(r => r.value === role);
    return foundRole ? foundRole.label : role;
  }

  formatStatus(status) {
    const statuses = this.getAvailableStatuses();
    const foundStatus = statuses.find(s => s.value === status);
    return foundStatus || { label: status, color: 'default' };
  }

  isStaffAvailable(staff) {
    return staff.status === 'active' && staff.isActive;
  }

  calculateWorkedHours(schedule, dateRange) {
    if (!schedule || !schedule.weeklySchedule) return 0;
    
    let totalHours = 0;
    
    Object.values(schedule.weeklySchedule).forEach(daySchedule => {
      if (daySchedule.isWorkingDay && daySchedule.shifts) {
        daySchedule.shifts.forEach(shift => {
          if (shift.startTime && shift.endTime) {
            const start = new Date(`2000-01-01 ${shift.startTime}`);
            const end = new Date(`2000-01-01 ${shift.endTime}`);
            
            if (end < start) {
              end.setDate(end.getDate() + 1);
            }
            
            const hours = (end - start) / (1000 * 60 * 60);
            totalHours += hours;
          }
        });
      }
    });
    
    return totalHours;
  }

  generateDefaultSchedule(shiftType = 'full') {
    const shifts = this.getAvailableShifts();
    const shift = shifts.find(s => s.value === shiftType);
    
    if (!shift) return {};
    
    const schedule = {};
    const weekDays = this.getWeekDays();
    
    weekDays.forEach(day => {
      schedule[day.value] = {
        isWorkingDay: day.value !== 'sunday', // Por defecto no trabaja domingos
        shifts: [{
          startTime: shift.hours.split(' - ')[0],
          endTime: shift.hours.split(' - ')[1],
          breakStart: '12:00',
          breakEnd: '13:00'
        }]
      };
    });
    
    return schedule;
  }

  validateStaffData(staffData) {
    const errors = [];
    
    if (!staffData.firstName?.trim()) {
      errors.push('El nombre es requerido');
    }
    
    if (!staffData.lastName?.trim()) {
      errors.push('El apellido es requerido');
    }
    
    if (!staffData.email?.trim()) {
      errors.push('El email es requerido');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(staffData.email)) {
      errors.push('El email no tiene un formato válido');
    }
    
    if (!staffData.role) {
      errors.push('El rol es requerido');
    }
    
    if (!staffData.phone?.trim()) {
      errors.push('El teléfono es requerido');
    }
    
    if (staffData.salary && (isNaN(staffData.salary) || staffData.salary < 0)) {
      errors.push('El salario debe ser un número válido');
    }
    
    return {
      isValid: errors.length === 0,
      errors
    };
  }
}

export default new StaffService();
