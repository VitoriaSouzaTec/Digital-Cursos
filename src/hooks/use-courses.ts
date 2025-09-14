// src/hooks/use-courses.ts
import { useState, useEffect } from 'react';
import { Course, CourseFormData } from '@/types/course';
import api from '@/lib/api'; // Importe o cliente de API

export function useCourses() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Carrega os cursos do backend ao montar o componente
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setIsLoading(true);
        const response = await api.get('/courses');
        setCourses(response.data);
      } catch (err) {
        setError('Não foi possível carregar os cursos.');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchCourses();
  }, []);

  // Adiciona um novo curso
  const addCourse = async (courseData: CourseFormData) => {
    try {
      const response = await api.post('/courses', courseData);
      setCourses(prevCourses => [...prevCourses, response.data]);
    } catch (err) {
      throw new Error('Erro ao adicionar o curso.');
    }
  };

  // Atualiza um curso existente
  const updateCourse = async (id: string, courseData: Partial<CourseFormData>) => {
    try {
      const response = await api.put(`/courses/${id}`, courseData);
      setCourses(prevCourses =>
        prevCourses.map(course => (course.id === id ? response.data : course))
      );
    } catch (err) {
      throw new Error('Erro ao atualizar o curso.');
    }
  };

  // Exclui um curso
  const deleteCourse = async (id: string) => {
    try {
      await api.delete(`/courses/${id}`);
      setCourses(prevCourses => prevCourses.filter(course => course.id !== id));
    } catch (err) {
      throw new Error('Erro ao excluir o curso.');
    }
  };

  // Esta função não é mais necessária, pois os dados vêm do estado do hook.
  // Você pode buscar um curso específico se a API tiver um endpoint para isso.
  const getCourseById = (id: string) => {
    return courses.find(course => course.id === id);
  };

  return {
    courses,
    isLoading,
    error,
    addCourse,
    updateCourse,
    deleteCourse,
    getCourseById
  };
}