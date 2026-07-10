import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth';
import { ClassService } from '../services/classService';

const classService = new ClassService();

export class ClassController {
  async getAllClasses(req: AuthenticatedRequest, res: Response) {
    try {
      const classes = await classService.getAllClasses();
      res.status(200).json({ classes });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  async getClassesByCourse(req: AuthenticatedRequest, res: Response) {
    try {
      const { courseId } = req.params;
      const classes = await classService.getClassesByCourse(parseInt(courseId));
      res.status(200).json({ classes });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  async getClassById(req: AuthenticatedRequest, res: Response) {
    try {
      const { id } = req.params;
      const classData = await classService.getClassById(parseInt(id));
      res.status(200).json({ class: classData });
    } catch (error: any) {
      res.status(404).json({ message: error.message });
    }
  }

  async createClass(req: AuthenticatedRequest, res: Response) {
    try {
      const classData = req.body;
      const newClass = await classService.createClass(classData);
      res.status(201).json({ message: 'Class created successfully', class: newClass });
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }
}
