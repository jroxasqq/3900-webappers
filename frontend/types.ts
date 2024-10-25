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

export type Question = {
  type: "multiple choice" | "drag and drop" | "hotspot";
};

export type Content = {
  type: "video" | "image" | "text";
};

export type Visibility = {
  options: "only me" | "only instructors" | "all classroom members";
};

export type Order = {
  contentType: Question | Content;
};

export type TutorialSummary = {
  tutorial_id: string;
  title: string;
  status: string;
  submissions: number[];
  colour: string;
  deadline: Date | null;
  release_date: Date | null;
  visibility: Visibility | undefined;
};

export type Tutorial = {
  _id: string;
  title: string;
  description: string;
  deadline: Date | null;
  release_date: Date | null;
  status: string;
  colour: string;
  visibility: string;
  creator_id: string;
  classroom_id: string;
  order: Order[];
};

export type User = {
  email: string;
  name: string;
  role: string;
  z_id: string;
  _id: string;
};

export type SectionContentMultipleChoice = {
  question: string;
  options: string[];
  correct_answer: string;
};

export type AdaptiveDataNone = {
  type: string,
  on_next: string
};

export type AdaptiveDataCorrectIncorrect = {
  type: string,
  on_correct: string,
  on_incorrect: string,
  attempts: number
};

export type AdaptiveDataIndividualAnswers = {
  type: string;
  pathways: {
    [option: string]: string;
  };
  attempts: number
};

export type AdaptiveData =
  | AdaptiveDataNone
  | AdaptiveDataCorrectIncorrect
  | AdaptiveDataIndividualAnswers;

export type SectionsData = {
  [title: string]: {
    contentId: string,
    sectionType: string;
    sectionContent: Object;
    adaptiveData: AdaptiveData;
  };
};

export type TutorialContent = {
  _id: string,
  tutorial_id: string,
  type: string,
  title: string,
  question?: string,
  options?: string[],
  correct_answer?: string,
  adaptive_pathway: AdaptiveData,
}
