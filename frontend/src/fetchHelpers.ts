"use client";

import config from "@/src/config.json";
import axios from "axios";
import { useAppContext } from "./context";

import {
  Classroom,
  ClassroomSummary,
  SectionsData,
  Tutorial,
  TutorialContent,
  User
} from "@/types";

export const fetchClassroom = async (
  classroomId: string,
  setClassroom: (_: Classroom) => void
) => {
  try {
    const token = localStorage.getItem("token");

    const res = await axios.get(
      `${config.BASE_URL}/api/classroom/${classroomId}`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    setClassroom(res.data);
  } catch (error) {
    console.log(error);
  }
};

export const fetchClassrooms = async (
  setClassrooms: (_: ClassroomSummary[]) => void
) => {
  try {
    const userId = localStorage.getItem("userId");

    const res = await axios.get(
      `${config.BASE_URL}/api/users/${userId}/classrooms`
    );
    setClassrooms(res.data);
  } catch (error) {
    console.log(error);
  }
};

export const fetchUser = async (setUser: (_: User) => void) => {
  try {
    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");

    const res = await axios.get(`${config.BASE_URL}/api/user/${userId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    setUser(res.data);
  } catch (error) {
    console.log(error);
  }
};

export const fetchRole = async (setRole: (_: string) => void) => {
  try {
    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");

    const res = await axios.get(`${config.BASE_URL}/api/user/${userId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    setRole(res.data.role);
  } catch (error) {
    console.log(error);
  }
};

export const editClassroom = async (
  classroomId: string,
  body: Partial<ClassroomSummary>,
  classroom: ClassroomSummary
) => {
  const { classrooms, setClassrooms } = useAppContext();
  try {
    const token = localStorage.getItem("token");

    await axios.put(`${config.BASE_URL}/api/classroom/${classroomId}`, body, {
      headers: { Authorization: `Bearer ${token}` },
    });

    // Update classroom context.
    classroom = { ...classroom, ...body };
    setClassrooms([...classrooms]);
  } catch (error) {
    console.log(error);
  }
};

export const leaveClassroom = async (classroomId: string, userId: string) => {
  const { classrooms, setClassrooms } = useAppContext();
  try {
    const token = localStorage.getItem("token");

    await axios.delete(
      `${config.BASE_URL}/api/classrooms/remove_users/${classroomId}`,
      {
        headers: { Authorization: `Bearer ${token}` },
        data: { user_ids: [userId] },
      }
    );

    // Update classroom context.
    setClassrooms(
      classrooms.filter((x: ClassroomSummary) => x.classroom_id !== classroomId)
    );
  } catch (error) {
    console.log(error);
  }
};

export const fetchTutorials = async (classroomId: string) => {
  const token = localStorage.getItem("token");
  if (!token) {
    throw new Error("Authorization token is missing");
  }

  try {
    const response = await fetch(`/api/classrooms/${classroomId}/tutorials`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (response.ok) {
      const data = await response.json();
      return data;
    } else {
      const errRes = await response.json();
      throw new Error(errRes.error || "Failed to fetch tutorials");
    }
  } catch (error) {
    console.log(error);
  }
};

// NOT SURE IF THIS WORKS - JUST STUB, NO THINKING
export const fetchTutorial = async (
  tutorialId: string,
  setTutorial: (_: Tutorial) => void
) => {
  try {
    const token = localStorage.getItem("token");

    const res = await axios.get(`${config.BASE_URL}/api/tutorials/${tutorialId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    setTutorial(res.data);
    console.log(res.data);
  } catch (error) {
    console.log(error);
  }
};

export const editTutorial = async (
  tutorialId: string,
  body: Partial<Tutorial>,
) => {
  try {
    const token = localStorage.getItem("token");

    await axios.put(`${config.BASE_URL}/api/tutorials/${tutorialId}`, body, {
      headers: { Authorization: `Bearer ${token}` },
    });
  } catch (error) {
    console.log(error);
  }
};
const getSectionContent = (section: TutorialContent) => {
  switch (section.type) {
    case 'multiple choice':
      return {
        question: section.question,
        options: section.options,
        correct_answer: section.correct_answer
      };
    case 'drag and drop':
      return {};
    case 'hotspot':
      return {};
    case 'content':
      return {};
    default:
      return {};
  }
};

// Format to be compliant with tutorial create/edit format.
const formatContent = (content: TutorialContent[]) => {
  const formattedContent: SectionsData = {};

  content.forEach((section: TutorialContent) => {
    formattedContent[section._id] = {
      sectionTitle: section.title,
      sectionType: section.type,
      sectionContent: getSectionContent(section),
      adaptiveData: section.adaptive_pathway
    }
  });

  return formattedContent;
};

export const fetchContent = async (
  tutorialId: string,
  setContent: Function
) => {
  try {
    const token = localStorage.getItem("token");

    const res = await axios.get(`${config.BASE_URL}/api/tutorial/${tutorialId}/content`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    setContent(formatContent(res.data));
  } catch (error) {
    console.log(error);
  }
};

export const setOrderTitles = async (
  tutorialId: string,
  sectionsData: SectionsData,
  setTitles: Function
) => {
  const token = localStorage.getItem("token");
  const res = await axios.get(`${config.BASE_URL}/api/tutorials/${tutorialId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  setTitles((res.data.order).map((id: string) => sectionsData[id].sectionTitle));
};