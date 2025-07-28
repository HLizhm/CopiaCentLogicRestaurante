import StaffService from '../services/StaffService.js';

// @desc    Obtener todos los miembros del personal
// @route   GET /api/v1/restaurant/staff
// @access  Privado (Solo manager)
export const getStaff = async (req, res, next) => {
  try {
    // Check if user is manager
    if (req.user.role !== 'manager') {
      return res.status(403).json({
        status: 'error',
        message: 'Access denied. Manager role required.'
      });
    }

    const restaurantId = req.user.restaurantId;
    const { role, isActive } = req.query;
    
    const filters = {};
    if (role) filters.role = role;
    if (isActive) filters.isActive = isActive === 'true';

    const staff = await StaffService.getStaff(restaurantId, filters);

    res.status(200).json({
      status: 'success',
      count: staff.length,
      data: {
        staff
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Obtener miembro específico del personal
// @route   GET /api/v1/restaurant/staff/:staffId
// @access  Privado (Solo manager)
export const getStaffMember = async (req, res, next) => {
  try {
    // Check if user is manager
    if (req.user.role !== 'manager') {
      return res.status(403).json({
        status: 'error',
        message: 'Access denied. Manager role required.'
      });
    }

    const restaurantId = req.user.restaurantId;
    const { staffId } = req.params;
    
    const staff = await StaffService.getStaffById(staffId, restaurantId);

    res.status(200).json({
      status: 'success',
      data: {
        staff
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Crear nuevo miembro del personal
// @route   POST /api/v1/restaurant/staff
// @access  Privado (Solo manager)
export const createStaffMember = async (req, res, next) => {
  try {
    // Check if user is manager
    if (req.user.role !== 'manager') {
      return res.status(403).json({
        status: 'error',
        message: 'Access denied. Manager role required.'
      });
    }

    const restaurantId = req.user.restaurantId;
    const staff = await StaffService.createStaff(req.body, restaurantId);

    res.status(201).json({
      status: 'success',
      message: 'Staff member created successfully',
      data: {
        staff
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Actualizar miembro del personal
// @route   PUT /api/v1/restaurant/staff/:staffId
// @access  Privado (Solo manager)
export const updateStaffMember = async (req, res, next) => {
  try {
    // Check if user is manager
    if (req.user.role !== 'manager') {
      return res.status(403).json({
        status: 'error',
        message: 'Access denied. Manager role required.'
      });
    }

    const restaurantId = req.user.restaurantId;
    const { staffId } = req.params;
    
    const staff = await StaffService.updateStaff(staffId, req.body, restaurantId);

    res.status(200).json({
      status: 'success',
      message: 'Staff member updated successfully',
      data: {
        staff
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Eliminar miembro del personal
// @route   DELETE /api/v1/restaurant/staff/:staffId
// @access  Privado (Solo manager)
export const deleteStaffMember = async (req, res, next) => {
  try {
    // Check if user is manager
    if (req.user.role !== 'manager') {
      return res.status(403).json({
        status: 'error',
        message: 'Access denied. Manager role required.'
      });
    }

    const restaurantId = req.user.restaurantId;
    const { staffId } = req.params;
    
    const result = await StaffService.deleteStaff(staffId, restaurantId);

    res.status(200).json({
      status: 'success',
      message: result.message
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Cambiar estado del miembro del personal
// @route   PATCH /api/v1/restaurant/staff/:staffId/status
// @access  Privado (Solo manager)
export const updateStaffStatus = async (req, res, next) => {
  try {
    // Check if user is manager
    if (req.user.role !== 'manager') {
      return res.status(403).json({
        status: 'error',
        message: 'Access denied. Manager role required.'
      });
    }

    const restaurantId = req.user.restaurantId;
    const { staffId } = req.params;
    
    const staff = await StaffService.toggleStaffStatus(staffId, restaurantId);

    res.status(200).json({
      status: 'success',
      message: 'Staff status updated successfully',
      data: {
        staff
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Obtener horario del personal
// @route   GET /api/v1/restaurant/staff/:staffId/schedule
// @access  Privado (Solo manager)
export const getStaffSchedule = async (req, res, next) => {
  try {
    // Check if user is manager
    if (req.user.role !== 'manager') {
      return res.status(403).json({
        status: 'error',
        message: 'Access denied. Manager role required.'
      });
    }

    const restaurantId = req.user.restaurantId;
    const { staffId } = req.params;
    
    const schedule = await StaffService.getStaffSchedule(staffId, restaurantId);

    res.status(200).json({
      status: 'success',
      data: {
        schedule
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Actualizar horario del personal
// @route   PUT /api/v1/restaurant/staff/:staffId/schedule
// @access  Privado (Solo manager)
export const updateStaffSchedule = async (req, res, next) => {
  try {
    // Check if user is manager
    if (req.user.role !== 'manager') {
      return res.status(403).json({
        status: 'error',
        message: 'Access denied. Manager role required.'
      });
    }

    const restaurantId = req.user.restaurantId;
    const { staffId } = req.params;
    
    const schedule = await StaffService.updateStaffSchedule(staffId, req.body, restaurantId);

    res.status(200).json({
      status: 'success',
      message: 'Staff schedule updated successfully',
      data: {
        schedule
      }
    });
  } catch (error) {
    next(error);
  }
};
