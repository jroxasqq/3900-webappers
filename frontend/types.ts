


export type ClassroomSummary = {
    classroom_id: string,
    code: string,
    name: string,
    term: string,
    colour: string,
    archived: boolean,
}

export type Classroom = {
    _id: string,
    educators: number[],
    course_code: string,
    name: string,
    term: string,
    instructor_code: string,
    join_code: string,
    tutorials: number[],
    students: number[],
    colour: string,
    archived: boolean,
}

export type TutorialSummary = {
    //TODO: edit to add deadline and schedule date
    _id: string,
    name: string,
    status: string,
    submissions: number[],
    colour: string,
}
