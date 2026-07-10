import { Router } from 'express';
import { CourseController } from '../controllers/courseController';
import { authenticateToken } from '../middleware/auth';

const router = Router();
const courseController = new CourseController();

router.get('/', (req, res) => courseController.getAllCourses(req, res));
router.get('/:id', (req, res) => courseController.getCourseById(req, res));
router.post('/', authenticateToken, (req, res) => courseController.createCourse(req, res));

export default router;
