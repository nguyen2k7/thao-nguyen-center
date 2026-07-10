import pool from '../config/database';
import { Course } from '../types';

export class CourseService {
  async getAllCourses(): Promise<Course[]> {
    try {
      const result = await pool.query('SELECT * FROM courses ORDER BY created_at DESC');
      return result.rows;
    } catch (error) {
      throw error;
    }
  }

  async getCourseById(id: number): Promise<Course> {
    try {
      const result = await pool.query('SELECT * FROM courses WHERE id = $1', [id]);
      if (result.rows.length === 0) {
        throw new Error('Course not found');
      }
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  }

  async createCourse(courseData: Partial<Course>): Promise<Course> {
    try {
      const { name, code, description, language, duration_hours, level } = courseData;
      const result = await pool.query(
        'INSERT INTO courses (name, code, description, language, duration_hours, level) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
        [name, code, description, language, duration_hours, level]
      );
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  }
}
