import express from 'express';
import { body } from 'express-validator';
import { register, registerOwner, login, getMe, logout, createStaff } from '../controllers/authController.js';
import { auth, ownerOnly } from '../middleware/auth.js';

const router = express.Router();

router.post('/register', [
  body('name').notEmpty().withMessage('Nombre es requerido'),
  body('email').isEmail().withMessage('Por favor incluye un email válido'),
  body('password').isLength({ min: 6 }).withMessage('La contraseña debe tener al menos 6 caracteres')
], register);

router.post('/register-owner', [
  body('name').notEmpty().withMessage('Nombre del propietario es requerido'),
  body('email').isEmail().withMessage('Por favor incluye un email válido'),
  body('password').isLength({ min: 6 }).withMessage('La contraseña debe tener al menos 6 caracteres'),
  body('restaurantName').notEmpty().withMessage('Nombre del restaurante es requerido'),
  body('restaurantAddress').notEmpty().withMessage('Dirección del restaurante es requerida'),
  body('restaurantPhone').notEmpty().withMessage('Teléfono del restaurante es requerido'),
  body('restaurantEmail').isEmail().withMessage('Email del restaurante debe ser válido')
], registerOwner);

router.post('/create-staff', auth, ownerOnly, [
  body('name').notEmpty().withMessage('Nombre es requerido'),
  body('email').isEmail().withMessage('Por favor incluye un email válido'),
  body('password').isLength({ min: 6 }).withMessage('La contraseña debe tener al menos 6 caracteres'),
  body('role').isIn(['gerente', 'cajero', 'mesero']).withMessage('Rol inválido'),
  body('restaurantId').notEmpty().withMessage('ID del restaurante es requerido')
], createStaff);

router.post('/login', [
  body('email').isEmail().withMessage('Por favor incluye un email válido'),
  body('password').exists().withMessage('La contraseña es requerida')
], login);

router.get('/me', auth, getMe);

router.post('/logout', auth, logout);

export default router;