import express from 'express';
import { body } from 'express-validator';
import { register, login, getMe, logout } from '../controllers/authController.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();

router.post('/register', [
  body('name').notEmpty().withMessage('Nombre es requerido'),
  body('email').isEmail().withMessage('Por favor incluye un email válido'),
  body('password').isLength({ min: 6 }).withMessage('La contraseña debe tener al menos 6 caracteres'),
  body('role').isIn(['gerente', 'cajero', 'mesero']).withMessage('Rol inválido')
], register);

router.post('/login', [
  body('email').isEmail().withMessage('Por favor incluye un email válido'),
  body('password').exists().withMessage('La contraseña es requerida')
], login);

router.get('/me', auth, getMe);

router.post('/logout', auth, logout);

export default router;