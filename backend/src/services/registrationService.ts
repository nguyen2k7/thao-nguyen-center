import pool from '../config/database';
import { Registration } from '../types';

export class RegistrationService {
  async generateRegistrationCode(): Promise<string> {
    return 'REG-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
  }

  async registerForClass(
    userId: number,
    classId: number,
    desiredFormat: string,
    currentLevel?: string
  ): Promise<Registration> {
    try {
      const registrationCode = await this.generateRegistrationCode();

      const result = await pool.query(
        `INSERT INTO registrations (user_id, class_id, registration_code, desired_format, current_level, status)
         VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
        [userId, classId, registrationCode, desiredFormat, currentLevel, 'pending']
      );

      return result.rows[0];
    } catch (error) {
      throw error;
    }
  }

  async getPendingRegistrations(): Promise<Registration[]> {
    try {
      const result = await pool.query(
        `SELECT r.*, u.full_name, u.email, c.class_code, co.name as course_name
         FROM registrations r
         JOIN users u ON r.user_id = u.id
         JOIN classes c ON r.class_id = c.id
         JOIN courses co ON c.course_id = co.id
         WHERE r.status = 'pending'
         ORDER BY r.created_at ASC`
      );
      return result.rows;
    } catch (error) {
      throw error;
    }
  }

  async confirmRegistration(registrationId: number): Promise<Registration> {
    try {
      const result = await pool.query(
        'UPDATE registrations SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING *',
        ['confirmed', registrationId]
      );

      if (result.rows.length === 0) {
        throw new Error('Registration not found');
      }

      // Update class student count
      const registration = result.rows[0];
      await pool.query(
        'UPDATE classes SET current_students = current_students + 1 WHERE id = $1',
        [registration.class_id]
      );

      return result.rows[0];
    } catch (error) {
      throw error;
    }
  }

  async rejectRegistration(registrationId: number): Promise<void> {
    try {
      await pool.query(
        'UPDATE registrations SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2',
        ['rejected', registrationId]
      );
    } catch (error) {
      throw error;
    }
  }

  async getRegistrationByCode(code: string): Promise<Registration> {
    try {
      const result = await pool.query(
        `SELECT r.*, u.full_name, u.email, c.class_code, co.name as course_name
         FROM registrations r
         JOIN users u ON r.user_id = u.id
         JOIN classes c ON r.class_id = c.id
         JOIN courses co ON c.course_id = co.id
         WHERE r.registration_code = $1`,
        [code]
      );

      if (result.rows.length === 0) {
        throw new Error('Registration not found');
      }

      return result.rows[0];
    } catch (error) {
      throw error;
    }
  }
}
