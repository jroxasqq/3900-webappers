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
  TutorialSummary,
  User,
} from "@/types";

/**
 * Fetches the classroom with the given id and passes it into the
 * given setter.
 *
 * @param classroomId - The ID of the classroom to be fetched
 * @param setClassroom - setter to set the new classroom value
 */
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

/**
 * Fetches the unarchived classrooms of the user and passes it into the
 * given setter.
 *
 * @param setClassrooms - setter to set the new classrooms value
 */
export const fetchUnarchivedClassrooms = async (
  setClassrooms: (_: ClassroomSummary[]) => void
) => {
  try {
    const userId = localStorage.getItem("userId");
    const token = localStorage.getItem("token");

    const res = await axios.get(
      `${config.BASE_URL}/api/users/${userId}/classrooms`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    setClassrooms(res.data.filter((c: ClassroomSummary) => !c.archived));
  } catch (error) {
    console.log(error);
  }
};

/**
 * Fetches all classrooms of the user and passes it into the
 * given setter.
 *
 * @param setClassrooms - setter to set the new classrooms value
 */
export const fetchClassrooms = async (
  setClassrooms: (_: ClassroomSummary[]) => void
) => {
  try {
    const userId = localStorage.getItem("userId");
    const token = localStorage.getItem("token");

    const res = await axios.get(
      `${config.BASE_URL}/api/users/${userId}/classrooms`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    setClassrooms(res.data);
  } catch (error) {
    console.log(error);
  }
};

/**
 * Fetches the current user and passes it into the given setter.
 *
 * @param setUser - setter to set the new user value
 */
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

/**
 * Fetches the current user's role and passes it into the given setter.
 *
 * @param setRole - setter to set the new role value
 */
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

/**
 * Edits a classroom with the given fields
 *
 * @param classroomId - the id of the classroom being edited
 * @param body - updated field values of classroom
 * @param classroom - the classroom being edited
 * @param classrooms - current classrooms state
 * @param setClassrooms - setter to set the new classrooms value
 */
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
    const newClassroom = { ...classroom, ...body };
    const newClassrooms = classrooms.map((c) =>
      c.classroom_id === classroomId ? newClassroom : c
    );
    setClassrooms(newClassrooms);
  } catch (error) {
    console.log(error);
  }
};

/**
 * Removes a given user from a given classroom
 *
 * @param classroomId - the id of the classroom being left
 * @param userId - the id of the user leaving the classroom
 * @param classrooms - current classrooms state
 * @param setClassrooms - setter to set the new classrooms value
 */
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
    setClassrooms([
      ...classrooms.filter(
        (x: ClassroomSummary) => x.classroom_id !== classroomId
      ),
    ]);
  } catch (error) {
    console.log(error);
  }
};

/**
 * Fetches all tutorials of a given classroom and passes it into the
 * given setter.
 *
 * @param classroomId - id of the classroom to fetch tutorials from
 * @param setTutorials - setter to set the new tutorials value
 */
export const fetchTutorials = async (
  classroomId: string,
  setTutorials: (_: TutorialSummary[]) => void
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

/**
 * Fetches a given tutorial's details and passes it into the
 * given setter.
 *
 * @param tutorialId - id of the tutorial to fetch details of
 * @param setTutorials - setter to set the new tutorials value
 */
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

/**
 * Edits a tutorial with the given fields
 *
 * @param tutorialId - the id of the tutorial being edited
 * @param body - updated field values of tutorial
 */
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

/**
 * Casts a given tutorial section to its type
 *
 * @param section - tutorial section to be cast
 * @returns type-casted tutorial section
 */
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

/**
 * Format tutorial content to be compliant with tutorial create/edit format.
 *
 * @param content - list of tutorial content to be formatted
 * @returns formatted tutorial content
 */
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

/**
 * Fetches a given tutorial's content and passes it into the
 * given setter formatted in the SectionsData type.
 *
 * @param tutorialId - id of the tutorial to fetch content of
 * @param setContent - setter to set the new content value
 */
export const fetchFormattedContent = async (
  tutorialId: string,
  setContent: (_: SectionsData) => void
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

/**
 * Fetches a given tutorial's content and passes it into the
 * given setter formatted in the SectionsData type.
 *
 * @param tutorialId - id of the tutorial to fetch content of
 * @param setContent - setter to set the new content value
 */
export const fetchRawContent = async (
  tutorialId: string,
  setContent: (_: TutorialContent[]) => void
) => {
  try {
    const token = localStorage.getItem("token");

    const res = await axios.get(
      `${config.BASE_URL}/api/tutorial/${tutorialId}/content`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    setContent(res.data);
  } catch (error) {
    console.log(error);
  }
};

/**
 * Fetches a given tutorial's content titles in the specific order
 * and passes it into the given setter.
 *
 * @param tutorialId - id of the tutorial to fetch content titles of
 * @param sectionsData - sections data of given tutorial
 * @param setTitles - setter to set the new content titles value
 */
export const setOrderTitles = async (
  tutorialId: string,
  sectionsData: SectionsData,
  setTitles: (_: string[]) => void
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
 *
 * @param tutorialId - The ID of the tutorial
 * @param questionId - The ID of the question to fetch
 * @returns Promise resolving to question content data or rejecting with an error
 */
export const fetchQuestionContent = async (
  tutorialId: string,
  questionId: string
) => {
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

/**
 * Posts a given response to a question and returns the next section
 *
 * @param tutorialId - The ID of the tutorial
 * @param contentID - The ID of the section being answered
 * @param responseData - the response data of the answer
 * @returns Promise resolving to the id of the next content section
 */
export const fetchNextSection = async (
  tutorialId: string,
  contentId: string,
  responseData: AnswerRequestType
): Promise<Order> => {
  try {
    const token = localStorage.getItem("token");

    const response = await axios.post(
      `${config.BASE_URL}/api/tutorial/${tutorialId}/content/${contentId}/response`,
      responseData,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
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
 * @param tutorialId - id of tutorial
 * @param contentId - id of content section
 * @param state - "in_progress" or "complete"
 */
export const saveProgress = async (
  tutorialId: string,
  contentId: string,
  state: string
) => {
  try {
    const reqBody = { state: state };
    const token = localStorage.getItem("token");
    await axios.post(
      `${config.BASE_URL}/api/tutorial/${tutorialId}/content/${contentId}`,
      reqBody,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    return;
  } catch (error) {
    console.log("Error saving progress:", error);
    throw error;
  }
};

/**
 * Fetches a given tutorial's number of submissions and passes
 * it into the given setter.
 *
 * @param classroomId - id of the classroom to fetch submissions of
 * @param tutorialId - id of the tutorial to fetch submissions of
 * @param setSubmissions - setter to set the new submission count value
 */
export const fetchNumSubmissions = async (
  classroomId: string,
  tutorialId: string,
  setSubmissions: (_: number) => void
) => {
  try {
    const token = localStorage.getItem("token");

    const res = await axios.get(
      `${config.BASE_URL}/api/classroom/${classroomId}/tutorial/${tutorialId}/data`,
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

/**
 * Returns a list of answer responses for a logged in student
 * @param tutorialId - tutorial to fetch reposnses for
 * @returns Array of objects
 */
export const fetchTutorialStudentResponses = async (tutorialId: string) => {
  try {
    const token = localStorage.getItem("token");

    const res = await axios.get(
      `${config.BASE_URL}/api/tutorial/${tutorialId}/content/response`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    return res.data;
  } catch (error) {
    console.log(error);
  }
};

/**
 * Returns a list of answer responses for a given student
 * @param tutorialId - tutorial to fetch reposnses for
 * @param studentId - the student's id to fetch responsed for
 * @returns Array of objects
 */
export const fetchTutorialStudentResponsesById = async (
  tutorialId: string,
  studentId: string
) => {
  try {
    const token = localStorage.getItem("token");

    const res = await axios.get(
      `${config.BASE_URL}/api/tutorial/${tutorialId}/content/response/${studentId}`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    return res.data;
  } catch (error) {
    console.log(error);
  }
};

/**
 * Returns a list of content section ids completed by a student
 * @param tutorialId - the tutorial where the content belongs to
 * @returns
 */
export const fetchTutorialProgress = async (tutorialId: string) => {
  try {
    const token = localStorage.getItem("token");

    const res = await axios.get(
      `${config.BASE_URL}/api/tutorial/${tutorialId}/content/progress`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    return res.data;
  } catch (error) {
    console.log(error);
  }
};
