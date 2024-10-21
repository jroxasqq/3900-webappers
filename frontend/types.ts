export type ClassroomSummary = {
  classroom_id: string;
  code: string;
  name: string;
  term: string;
  colour: string;
  archived: boolean;
};

export type Classroom = {
  _id: string;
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

// TODO:  Update this
export type Question = {
  type: string;
};

export type TutorialSummary = {
  tutorial_id: string;
  title: string;
  status: string;
  submissions: number[];
  colour: string;
  deadline: Date;
  release_date: Date;
};

export type Tutorial = {
  _id: string;
  title: string;
  description: string;
  deadline: Date;
  release_date: Date;
  status: string;
  visibility: boolean;
  creator_id: string;
  classroom_id: string;
  order: Question[];
};

export type User = {
  email: string;
  name: string;
  role: string;
  z_id: string;
  _id: string;
};

export type SectionContentMultipleChoice = {
  question: string,
  options: string[],
  answer: string
};

export type AdaptiveDataNone = {
  type: string,
  next_question: string
};

export type AdaptiveDataCorrectIncorrect = {
  type: string,
  correct: string,
  incorrect: string
};

export type AdaptiveDataCorrectIncorrectWithAttempts = {
  type: string,
  correct: string,
  incorrect: string,
  attempts: number
};

export type AdaptiveDataIndividualAnswers = {
  type: string,
  pathways: {
    [option: string]: string
  }
};

export type AdaptiveData = AdaptiveDataNone | AdaptiveDataCorrectIncorrect | AdaptiveDataCorrectIncorrectWithAttempts | AdaptiveDataIndividualAnswers;

export type SectionsData = {
  [title: string]: {
    sectionType: string,
    sectionContent: Object,
    adaptiveData: AdaptiveData
  }
};