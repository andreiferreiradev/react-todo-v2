/* eslint-disable @typescript-eslint/no-explicit-any */

import axios from "axios";

export class TaskService {
  async createTask(data: any): Promise<any> {
    
    const result = await axios.post("http://localhost:3000/tasks", {
      title: data.title,
    });

    return result;
  }

  async removeTask(id: string): Promise<any> {
    return await axios.delete(`http://localhost:3000/tasks/${id}`);
  }

  async updateTask(id: string, title: string): Promise<any> {
    return await axios.patch(`http://localhost:3000/tasks/${id}`, {
      title,
    });
  }

  async list(): Promise<any> {
    const result = await axios.get("http://localhost:3000/tasks");

    return result.data;
  }
}
