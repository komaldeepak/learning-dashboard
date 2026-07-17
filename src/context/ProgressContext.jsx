import React, { createContext, useState, useEffect } from 'react';
import { courses } from '../data/mockData';

export const ProgressContext = createContext();

export const ProgressProvider = ({ children }) => {
  const [progress, setProgress] = useState({});

  useEffect(() => {
    const savedProgress = localStorage.getItem('learnSphereProgress');
    if (savedProgress) {
      setProgress(JSON.parse(savedProgress));
    } else {
      const initialProgress = {};
      courses.forEach(course => {
        initialProgress[course.id] = course.modules.map(m => ({
          id: m.id,
          completed: m.completed
        }));
      });
      setProgress(initialProgress);
    }
  }, []);

  const toggleModuleCompletion = (courseId, moduleId) => {
    const updatedProgress = { ...progress };
    if (!updatedProgress[courseId]) {
      updatedProgress[courseId] = [];
    }
    
    const moduleProgress = updatedProgress[courseId];
    const moduleIndex = moduleProgress.findIndex(m => m.id === moduleId);
    
    if (moduleIndex > -1) {
      moduleProgress[moduleIndex].completed = !moduleProgress[moduleIndex].completed;
    } else {
      moduleProgress.push({ id: moduleId, completed: true });
    }
    
    setProgress(updatedProgress);
    localStorage.setItem('learnSphereProgress', JSON.stringify(updatedProgress));
  };

  const getCourseProgress = (courseId) => {
    const course = courses.find(c => c.id === courseId);
    if (!course) return 0;

    const moduleProgress = progress[courseId] || [];
    if (moduleProgress.length === 0) return 0;

    const completed = moduleProgress.filter(m => m.completed).length;
    return Math.round((completed / course.modules.length) * 100);
  };

  const getModuleStatus = (courseId, moduleId) => {
    const moduleProgress = progress[courseId] || [];
    const module = moduleProgress.find(m => m.id === moduleId);
    return module ? module.completed : false;
  };

  return (
    <ProgressContext.Provider value={{ 
      progress, 
      toggleModuleCompletion, 
      getCourseProgress,
      getModuleStatus 
    }}>
      {children}
    </ProgressContext.Provider>
  );
};

export const useProgress = () => {
  const context = React.useContext(ProgressContext);
  if (!context) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return context;
};
