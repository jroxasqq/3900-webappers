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
  deadline: Date|null;
  release_date: Date|null;
  visibility: String;
};

export type Tutorial = {
  _id: string;
  title: string;
  description: string;
  deadline: Date|null;
  release_date: Date|null;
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
