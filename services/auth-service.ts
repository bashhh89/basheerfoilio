import { anythingLLMClient } from '@/components/ai/anything-llm-client';

export class AuthService {
  // Check if the AnythingLLM instance is in multi-user mode
  static async checkMultiUserMode(): Promise<boolean> {
    try {
      const response = await anythingLLMClient.checkMultiUserMode();
      return response.isMultiUser || false;
    } catch (error) {
      console.error('Error checking multi-user mode:', error);
      return false;
    }
  }

  // Get all users (only works in multi-user mode)
  static async getUsers(): Promise<any[]> {
    try {
      const response = await anythingLLMClient.getUsers();
      return response.users || [];
    } catch (error) {
      console.error('Error fetching users:', error);
      return [];
    }
  }

  // Create a new user (only works in multi-user mode)
  static async createUser(username: string, password: string, role: string = 'default'): Promise<any> {
    try {
      const response = await anythingLLMClient.createUser(username, password, role);
      return response.user || null;
    } catch (error) {
      console.error('Error creating user:', error);
      throw error;
    }
  }

  // Delete a user (only works in multi-user mode)
  static async deleteUser(userId: string): Promise<boolean> {
    try {
      await anythingLLMClient.deleteUser(userId);
      return true;
    } catch (error) {
      console.error('Error deleting user:', error);
      return false;
    }
  }

  // Validate API key and connection
  static async validateConnection(): Promise<boolean> {
    try {
      await anythingLLMClient.checkAuth();
      return true;
    } catch (error) {
      console.error('Error validating connection:', error);
      return false;
    }
  }
}