import { validationResult } from 'express-validator';
import AuthService from '../services/AuthService.js';

// @desc    Registrar usuario
// @route   POST /api/v1/auth/register
// @access  Público
export const register = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        status: 'error',
        message: 'Errores de validación',
        errors: errors.array()
      });
    }

    const result = await AuthService.register(req.body);

    res.status(201).json({
      status: 'success',
      message: 'Usuario registrado exitosamente',
      data: result
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Iniciar sesión
// @route   POST /api/v1/auth/login
// @access  Público
export const login = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        status: 'error',
        message: 'Errores de validación',
        errors: errors.array()
      });
    }

    const result = await AuthService.login(req.body.email, req.body.password);

    res.status(200).json({
      status: 'success',
      message: 'Inicio de sesión exitoso',
      data: result
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Obtener usuario actual logueado
// @route   GET /api/v1/auth/me
// @access  Privado
export const getMe = async (req, res, next) => {
  try {
    const user = await AuthService.getProfile(req.user.id);

    res.status(200).json({
      status: 'success',
      data: {
        user
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Actualizar perfil de usuario
// @route   PUT /api/v1/auth/me
// @access  Privado
export const updateProfile = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        status: 'error',
        message: 'Errores de validación',
        errors: errors.array()
      });
    }

    const user = await AuthService.updateProfile(req.user.id, req.body);

    res.status(200).json({
      status: 'success',
      message: 'Perfil actualizado exitosamente',
      data: {
        user
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Cambiar contraseña
// @route   PUT /api/v1/auth/password
// @access  Privado
export const changePassword = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        status: 'error',
        message: 'Errores de validación',
        errors: errors.array()
      });
    }

    const { currentPassword, newPassword } = req.body;
    const result = await AuthService.changePassword(req.user.id, currentPassword, newPassword);

    res.status(200).json({
      status: 'success',
      data: result
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Cerrar sesión de usuario
// @route   POST /api/v1/auth/logout
// @access  Privado
//TODO La funcionalidad de logout puede variar según como se manejen las sesiones
// Por ejemplo, si se usa JWT, solo necesitas limpiar el token del cliente
export const logout = async (req, res, next) => {
  try {
    res.status(200).json({
      status: 'success',
      message: 'Sesión cerrada exitosamente',
      data: {}
    });
  } catch (error) {
    next(error);
  }
};
