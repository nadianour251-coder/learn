
import { Injectable, inject } from '@angular/core';
import { GoogleGenAI, Type } from '@google/genai';
import { Course } from '../models/course.model';

@Injectable({
  providedIn: 'root',
})
export class CourseGeneratorService {
  private readonly ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  async generateCourses(topic: string): Promise<Course[]> {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Generate a list of 6 diverse e-learning courses about ${topic}. Provide the data in a valid JSON array format. Each course must have a unique id, title, a compelling description (2-3 sentences), a level (Beginner, Intermediate, or Advanced), and a list of 5 lesson titles with estimated durations.`,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                level: { type: Type.STRING, enum: ['Beginner', 'Intermediate', 'Advanced'] },
                lessons: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      title: { type: Type.STRING },
                      duration: { type: Type.STRING },
                    },
                    required: ['title', 'duration']
                  },
                },
              },
              required: ['id', 'title', 'description', 'level', 'lessons']
            },
          },
        },
      });

      const jsonString = response.text;
      const coursesData: Omit<Course, 'imageUrl'>[] = JSON.parse(jsonString);
      
      return coursesData.map((course, index) => ({
        ...course,
        imageUrl: `https://picsum.photos/seed/${course.id}/600/400`,
      }));

    } catch (error) {
      console.error('Error generating courses:', error);
      throw new Error('Failed to generate course content. Please check your API key and try again.');
    }
  }
}
