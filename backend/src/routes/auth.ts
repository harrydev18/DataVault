import { Router } from 'express';
import { signup, login } from '../controllers/auth';

const router = Router();

router.post('/register', signup);
router.post('/login', login);

export default router;
