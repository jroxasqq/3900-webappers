"use client";

import config from "@/src/config.json";
import axios from "axios";

import {
  AnswerRequestType,
  Classroom,
  ClassroomSummary,
  Order,
  SectionsData,
  Tutorial,
  TutorialContent,
  TutorialRequest,
  User,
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

export const fetchUnarchivedClassrooms = async (
  setClassrooms: (_: ClassroomSummary[]) => void
) => {
  try {
    const userId = localStorage.getItem("userId");

    const res = await axios.get(
      `${config.BASE_URL}/api/users/${userId}/classrooms`
    );
    setClassrooms(res.data.filter((c: ClassroomSummary) => !c.archived));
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
  classroom: ClassroomSummary,
  classrooms: ClassroomSummary[],
  setClassrooms: (_: ClassroomSummary[]) => void
) => {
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

export const leaveClassroom = async (
  classroomId: string,
  userId: string,
  classrooms: ClassroomSummary[],
  setClassrooms: (_: ClassroomSummary[]) => void
) => {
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

export const fetchTutorials = async (
  classroomId: string,
  setTutorials: Function
) => {
  try {
    const auth = {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    };
    const res = await axios.get(
      `${config.BASE_URL}/api/classrooms/${classroomId}/tutorials`,
      auth
    );
    setTutorials(res.data);
  } catch (error) {
    console.log(error);
  }
};

export const fetchTutorial = async (
  tutorialId: string,
  setTutorial: (_: Tutorial) => void
) => {
  try {
    const token = localStorage.getItem("token");

    const res = await axios.get(
      `${config.BASE_URL}/api/tutorials/${tutorialId}`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    setTutorial(res.data);
  } catch (error) {
    console.log(error);
  }
};

export const editTutorial = async (
  tutorialId: string,
  body: Partial<TutorialRequest>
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
    case "multiple choice":
      return {
        question: section.question,
        options: section.options,
        correct_answer: section.correct_answer,
      };
    case "drag and drop":
      return {};
    case "hotspot":
      return {
        question: section.question,
        image_url: section.image_url,
        map: section.map,
        answer_region: section.answer_region,
      };
    case "content":
      return {
        content: section.content,
      };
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
      adaptiveData: section.adaptive_pathway,
    };
  });

  return formattedContent;
};

export const fetchContent = async (
  tutorialId: string,
  setContent: Function
) => {
  try {
    const token = localStorage.getItem("token");

    const res = await axios.get(
      `${config.BASE_URL}/api/tutorial/${tutorialId}/content`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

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
  const res = await axios.get(
    `${config.BASE_URL}/api/tutorials/${tutorialId}`,
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );
  setTitles(res.data.order.map((id: string) => sectionsData[id].sectionTitle));
};

/**
 * Fetches the content of the first question in a tutorial
 * @param tutorialId - The ID of the tutorial
 * @param questionId - The ID of the question to fetch
 * @param token - The authorization token for the request
 * @returns Promise resolving to question content data or rejecting with an error
 */
export const fetchQuestionContent = async (
  tutorialId: string,
  questionId: Order
) => {
  console.log(tutorialId, questionId);
  const token = localStorage.getItem("token");
  const auth = {
    headers: { Authorization: `Bearer ${token}` },
  };

  try {
    const response = await axios.get(
      `${config.BASE_URL}/api/tutorial/${tutorialId}/content/${questionId}`,
      auth
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching question content:", error);
    throw error;
  }
};

export const fetchNextSection = async (
  tutorialId: string,
  contentId: string,
  responseData: AnswerRequestType
): Promise<Order> => {
  try {
    const token = localStorage.getItem("token");
    console.log("response data in fetch");
    console.log(responseData);

    const response = await axios.post(
      `${config.BASE_URL}/api/tutorial/${tutorialId}/content/${contentId}/response`,
      responseData,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    console.log(response);
    return response.data.next_id;
  } catch (error) {
    console.error("Error fetching next section:", error);
    throw error;
  }
};

/**
 * Given a js file object representing a jpg or png image, such as one taken
 * from a html file input element, return a promise which resolves to the file
 * data as a data url.
 *
 * @param {File} file The file to be read.
 * @return {Promise<string>} Promise which resolves to the file as a data url.
 */
export const fileToDataUrl = (file: Blob) => {
  if (!file) return;
  const validFileTypes = ["image/jpeg", "image/png", "image/jpg"];
  const valid = validFileTypes.find((type) => type === file.type);
  // Bad data, let's walk away.
  if (!valid) {
    throw Error("provided file is not a png, jpg or jpeg image.");
  }

  const reader = new FileReader();
  const dataUrlPromise = new Promise((resolve, reject) => {
    reader.onerror = reject;
    reader.onload = () => resolve(reader.result);
  });
  reader.readAsDataURL(file);
  return dataUrlPromise;
};

/**
 * Saves the last question accessed in a tutorial to preserve student progress
 * for when the student resumes the tutorial.
 *
 * @param {tutorialId} - id of tutorial
 * @param {contentId} - id of content section
 * @param {state} "in_progress" or "complete"
 */
export const saveProgress = async (
  tutorialId: string,
  contentId: string,
  state: string
) => {
  try {
    const reqBody = { state: state };
    const token = localStorage.getItem("token");
    const res = await axios.post(
      `${config.BASE_URL}/api/tutorial/${tutorialId}/content/${contentId}`,
      reqBody,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    console.log(res.data.message);
  } catch (error) {
    console.log("Error saving progress:", error);
    throw error;
  }
};

export const fetchNumSubmissions = async (
  setSubmissions: (_: number) => void,
  tutorialId: string
) => {
  try {
    const token = localStorage.getItem("token");

    const res = await axios.get(
      `${config.BASE_URL}/api/data/tutorial/${tutorialId}/`,
      {
        params: { view: "individual" },
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    setSubmissions(
      res.data.filter(
        (submission: { state: string }) => submission.state === "complete"
      ).length
    );
  } catch (error) {
    console.log(error);
  }
};
