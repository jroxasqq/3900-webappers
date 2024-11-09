import { Dayjs } from "dayjs";
import { Map } from "react-img-mapper";

export type ID = string;

export type Question = "multiple choice" | "drag and drop" | "hotspot";

export type Order = Question | "content" | "End";

export type ClassroomSummary = {
  classroom_id: ID;
  code: string;
  name: string;
  term: string;
  colour: string;
  archived: boolean;
};

export type Classroom = {
  _id: ID;
  educators: string[];
  course_code: string;
  name: string;
  term: string;
  instructor_code: string;
  join_code: string;
  tutorials: string[];
  students: string[];
  colour: string;
  archived: boolean;
};

export type TutorialSummary = {
  tutorial_id: ID;
  title: string;
  status: string;
  submissions: number[];
  progress_state: string;
  colour: string;
  deadline: Dayjs;
  release_date: Dayjs;
  visibility: string;
  has_opened: Dayjs;
};

export type TutorialRequest = {
  title: string;
  description: string;
  deadline: Dayjs;
  release_date: Dayjs;
  status: string;
  colour: string;
  visibility: string;
  order: string[];
  has_opened: Dayjs;
};

export type Tutorial = {
  _id: ID;
  title: string;
  description: string;
  deadline: Dayjs;
  release_date: Dayjs;
  status: string;
  colour: string;
  visibility: string;
  creator_id: string;
  classroom_id: ID;
  order: string[];
  has_opened: Dayjs;
  current_content: string;
};

export type User = {
  _id: ID;
  email: string;
  name: string;
  role: string;
  z_id: string;
};

export type UserStats = {
  name: string;
  zid: string;
  id: ID;
  progress_status: string;
  score: string;
  time: string;
};

export type SummaryStats = {
  title: string;
  percentage: number;
  average_time_taken: number;
  total_responses: number;
};

export type SummaryStatsCsv = {
  Title: string;
  "Percentage Correct": number;
  "Average Time Taken": number;
  "Percentage Given": number;
};

export type SectionMultipleChoice = {
  question: string;
  options: string[];
  correct_answer: string;
};

export type SectionContent = {
  content: object;
};

export type SectionDragAndDrop = object; // NOT IMPLEMENTED.

export type SectionHotspot = {
  question: string;
  image_url: string;
  map: Map;
  answer_region: string;
};

export type SectionContentTypes =
  | SectionMultipleChoice
  | SectionContent
  | SectionDragAndDrop
  | SectionHotspot;

export type AdaptiveDataNone = {
  type: string;
  on_next: string;
};

export type AdaptiveDataCorrectIncorrect = {
  type: string;
  on_correct: string;
  on_incorrect: string;
  attempts: number;
};

export type AdaptiveDataIndividualAnswers = {
  type: string;
  pathways: {
    [option: string]: string;
  };
  attempts: number;
};

export type AdaptiveData =
  | AdaptiveDataNone
  | AdaptiveDataCorrectIncorrect
  | AdaptiveDataIndividualAnswers;

export type SectionsData = {
  [contentId: string]: sectionData;
};

export type sectionData = {
  sectionTitle: string;
  sectionType: string;
  sectionContent: SectionContentTypes;
  adaptiveData: AdaptiveData;
};

export type TutorialContent = {
  _id: ID;
  tutorial_id: ID;
  type: string;
  title: string;
  question?: string; // question sections
  options?: string[]; // multiple choice section
  correct_answer?: string; // multiple choice section
  content?: object[]; // content section
  map?: object; // hotspot section
  image_url?: string; // hotspot section
  answer_region?: string; // hotspot section
  adaptive_pathway: AdaptiveData;
};

export type SectionType = Content | MCQ;

export type Content = {
  _id: string;
  tutorial_id: string;
  type: string;
  title: string;
  content: object[];
  adaptive_pathway: AdaptiveData;
};

export type MCQ = {
  _id: ID;
  tutorial_id: ID;
  type: string;
  title: string;
  question: string;
  options: string[];
  correct_answer: string;
  adaptive_pathway: AdaptiveData;
};

export type Hotspot = {
  _id: ID;
  tutorial_id: string;
  type: string;
  title: string;
  question: string;
  image_url: string;
  map: Map;
  answer_region: string;
  adaptive_pathway: AdaptiveData;
};

export type AnswerRequestType = ContentRequest | MCQRequest | HotspotRequest;

export type ContentRequest = {
  time_taken?: number;
};

export type StudentResponseSummary = {
  content_id: ID;
  is_correct: boolean;
  response: string;
  time_taken: number;
  title: string;
};

export type ResponseSummary = {
  questionAmount: number;
  correct: number;
  timeTaken: number;
  title: string;
};

export type MCQRequest = {
  time_taken: number;
  response: string;
  attempt: number;
};

export type HotspotRequest = {
  time_taken: number;
  response: string;
  attempt: number;
};
