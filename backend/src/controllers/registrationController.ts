import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth';
import { RegistrationService } from '../services/registrationService';

const registrationService = new RegistrationService();

export class RegistrationController {
  async registerForClass(req: AuthenticatedRequest, res: Response) {
    try {
      if (!req.user) {
        return res.status(401).json({ message: 'Unauthorized' });
      }

      const { class_id, desired_format, current_level } = req.body;

      if (!class_id || !desired_format) {
        return res.status(400).json({ message: 'Class ID and desired format are required' });
      }

      const registration = await registrationService.registerForClass(
        req.user.id,
        class_id,
        desired_format,
        current_level
      );

      res.status(201).json({
        message: 'Registration successful',
        registration,
      });
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }

  async getPendingRegistrations(req: AuthenticatedRequest, res: Response) {
    try {
      const registrations = await registrationService.getPendingRegistrations();
      res.status(200).json({ registrations });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  async confirmRegistration(req: AuthenticatedRequest, res: Response) {
    try {
      const { id } = req.params;
      const registration = await registrationService.confirmRegistration(parseInt(id));
      res.status(200).json({ message: 'Registration confirmed', registration });
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }

  async rejectRegistration(req: AuthenticatedRequest, res: Response) {
    try {
      const { id } = req.params;
      await registrationService.rejectRegistration(parseInt(id));
      res.status(200).json({ message: 'Registration rejected' });
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }

  async getRegistrationByCode(req: AuthenticatedRequest, res: Response) {
    try {
      const { code } = req.params;
      const registration = await registrationService.getRegistrationByCode(code);
      res.status(200).json({ registration });
    } catch (error: any) {
      res.status(404).json({ message: error.message });
    }
  }
}
