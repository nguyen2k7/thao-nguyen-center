import pool from '../config/database';
import { Class } from '../types';

export class ClassService {
  async getAllClasses(): Promise<Class[]> {
    try {
      const result = await pool.query(`
        SELECT c.*, co.name as course_name, u.full_name as teacher_name
        FROM classes c
        JOIN courses co ON c.course_id = co.id
        JOIN users u ON c.teacher_id = u.id
        WHERE c.status = 'active'
        ORDER BY c.created_at DESC
      `);
      return result.rows;
    } catch (error) {
      throw error;
    }
  }

  async getClassesByCourse(courseId: number): Promise<Class[]> {
    try {
      const result = await pool.query(
        'SELECT * FROM classes WHERE course_id = $1 AND status = $2 ORDER BY created_at DESC',
        [courseId, 'active']
      );
      return result.rows;
    } catch (error) {
      throw error;
    }
  }

  async getClassById(id: number): Promise<Class> {
    try {
      const result = await pool.query(
        `SELECT c.*, co.name as course_name, u.full_name as teacher_name
         FROM classes c
         JOIN courses co ON c.course_id = co.id
         JOIN users u ON c.teacher_id = u.id
         WHERE c.id = $1`,
        [id]
      );
      if (result.rows.length === 0) {
        throw new Error('Class not found');
      }
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  }

  async createClass(classData: Partial<Class>): Promise<Class> {
    try {
      const {
        course_id,
        class_code,
        teacher_id,
        schedule_day,
        start_time,
        end_time,
        class_format,
        tuition_fee,
        max_students,
      } = classData;

      const result = await pool.query(
        `INSERT INTO classes (course_id, class_code, teacher_id, schedule_day, start_time, end_time, class_format, tuition_fee, max_students)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *`,
        [
          course_id,
          class_code,
          teacher_id,
          schedule_day,
          start_time,
          end_time,
          class_format,
          tuition_fee,
          max_students,
        ]
      );
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  }
}
