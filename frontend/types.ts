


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
    educators: string[],
    course_code: string,
    name: string,
    term: string,
    instructor_code: string,
    join_code: string,
    tutorials: string[],
    students: string[],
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

export type User = {
    email: string,
    name: string,
    role: string,
    z_id: string,
    _id: string,
}
