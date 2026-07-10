import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth';
import { CourseService } from '../services/courseService';

const courseService = new CourseService();

export class CourseController {
  async getAllCourses(req: AuthenticatedRequest, res: Response) {
    try {
      const courses = await courseService.getAllCourses();
      res.status(200).json({ courses });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  async getCourseById(req: AuthenticatedRequest, res: Response) {
    try {
      const { id } = req.params;
      const course = await courseService.getCourseById(parseInt(id));
      res.status(200).json({ course });
    } catch (error: any) {
      res.status(404).json({ message: error.message });
    }
  }

  async createCourse(req: AuthenticatedRequest, res: Response) {
    try {
      const courseData = req.body;
      const course = await courseService.createCourse(courseData);
      res.status(201).json({ message: 'Course created successfully', course });
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }
}
