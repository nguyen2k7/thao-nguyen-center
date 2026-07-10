import { Router } from 'express';
import { RegistrationController } from '../controllers/registrationController';
import { authenticateToken, authorizeRole } from '../middleware/auth';

const router = Router();
const registrationController = new RegistrationController();

router.post('/', authenticateToken, (req, res) =>
  registrationController.registerForClass(req, res)
);
router.get('/pending', authenticateToken, authorizeRole('admin'), (req, res) =>
  registrationController.getPendingRegistrations(req, res)
);
router.put('/:id/confirm', authenticateToken, authorizeRole('admin'), (req, res) =>
  registrationController.confirmRegistration(req, res)
);
router.put('/:id/reject', authenticateToken, authorizeRole('admin'), (req, res) =>
  registrationController.rejectRegistration(req, res)
);
router.get('/code/:code', (req, res) =>
  registrationController.getRegistrationByCode(req, res)
);

export default router;
