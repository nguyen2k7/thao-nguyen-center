import { Router } from 'express';
import { ClassController } from '../controllers/classController';
import { authenticateToken } from '../middleware/auth';

const router = Router();
const classController = new ClassController();

router.get('/', (req, res) => classController.getAllClasses(req, res));
router.get('/course/:courseId', (req, res) => classController.getClassesByCourse(req, res));
router.get('/:id', (req, res) => classController.getClassById(req, res));
router.post('/', authenticateToken, (req, res) => classController.createClass(req, res));

export default router;
