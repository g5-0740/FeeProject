
import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { roadmapTasks } from "../data";

const HyraContext = createContext(null);

const initialProfile = {
  name: "Jaanvi",
  year: "1st year",
  goal: "Frontend Development",
  skills: ["HTML", "CSS"],
  experience: "Beginner",
  hours: "5 hours/week",
  email: "jaanvi@example.com",
  college: "B.Tech Computer Science"
};

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

export function HyraProvider({ children }) {
  const [profile, setProfile] = useState(() => readStorage("hyra-profile", initialProfile));
  const [savedIds, setSavedIds] = useState(() => readStorage("hyra-saved", [1, 4]));
  const [completedTasks, setCompletedTasks] = useState(() => readStorage("hyra-tasks", ["goal"]));
  const [applications, setApplications] = useState(() => readStorage("hyra-applications", [
    { id: 3, status: "Interview", date: "2026-10-21" }
  ]));
  const [projectProgress, setProjectProgress] = useState(() => readStorage("hyra-projects", {}));

  useEffect(() => localStorage.setItem("hyra-profile", JSON.stringify(profile)), [profile]);
  useEffect(() => localStorage.setItem("hyra-saved", JSON.stringify(savedIds)), [savedIds]);
  useEffect(() => localStorage.setItem("hyra-tasks", JSON.stringify(completedTasks)), [completedTasks]);
  useEffect(() => localStorage.setItem("hyra-applications", JSON.stringify(applications)), [applications]);
  useEffect(() => localStorage.setItem("hyra-projects", JSON.stringify(projectProgress)), [projectProgress]);

  const toggleSaved = id =>
    setSavedIds(old => old.includes(id) ? old.filter(x => x !== id) : [...old, id]);

  const toggleTask = id =>
    setCompletedTasks(old => old.includes(id) ? old.filter(x => x !== id) : [...old, id]);

  const addApplication = id =>
    setApplications(old =>
      old.some(a => a.id === id)
        ? old
        : [...old, { id, status: "Planning to apply", date: new Date().toISOString().slice(0, 10) }]
    );

  const updateApplication = (id, status) =>
    setApplications(old => old.map(a => a.id === id ? { ...a, status } : a));

  const toggleProjectTask = (projectId, task) =>
    setProjectProgress(old => {
      const current = old[projectId] || [];
      return {
        ...old,
        [projectId]: current.includes(task)
          ? current.filter(x => x !== task)
          : [...current, task]
      };
    });

  const resetProgress = () => {
    setCompletedTasks(["goal"]);
    setApplications([]);
    setProjectProgress({});
  };

  const value = useMemo(() => ({
    profile,
    setProfile,
    savedIds,
    toggleSaved,
    completedTasks,
    toggleTask,
    applications,
    addApplication,
    updateApplication,
    projectProgress,
    toggleProjectTask,
    resetProgress,
    roadmapTasks
  }), [profile, savedIds, completedTasks, applications, projectProgress]);

  return (
    <HyraContext.Provider value={value}>
      {children}
    </HyraContext.Provider>
  );
}

export function useHyra() {
  const context = useContext(HyraContext);

  if (!context) {
    throw new Error("useHyra must be used inside HyraProvider");
  }

  return context;
}
