import StaffService from '../services/StaffService.js';

// @desc    Get all staff members
// @route   GET /api/v1/restaurant/staff
// @access  Private (Manager only)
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

// @desc    Get specific staff member
// @route   GET /api/v1/restaurant/staff/:staffId
// @access  Private (Manager only)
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

// @desc    Create new staff member
// @route   POST /api/v1/restaurant/staff
// @access  Private (Manager only)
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

// @desc    Update staff member
// @route   PUT /api/v1/restaurant/staff/:staffId
// @access  Private (Manager only)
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

// @desc    Delete staff member
// @route   DELETE /api/v1/restaurant/staff/:staffId
// @access  Private (Manager only)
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

// @desc    Toggle staff member status
// @route   PATCH /api/v1/restaurant/staff/:staffId/status
// @access  Private (Manager only)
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

// @desc    Get staff schedule
// @route   GET /api/v1/restaurant/staff/:staffId/schedule
// @access  Private (Manager only)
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

// @desc    Update staff schedule
// @route   PUT /api/v1/restaurant/staff/:staffId/schedule
// @access  Private (Manager only)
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
