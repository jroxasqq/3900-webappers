import '@testing-library/jest-dom';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import StudentClassroomPage from '../src/app/student/classroom/[classroomid]/page';
import { fetchClassroom } from '../src/helpers/apiHelpers';
import Navbar from '@/src/components/navbar/Navbar';

jest.mock('../src/helpers/apiHelpers', () => ({
  fetchClassroom: jest.fn(),
}));

jest.mock('../src/components/navbar/Navbar', () => jest.fn(() => <div>Mocked Navbar</div>));
jest.mock('../src/components/classroompage/TutorialsTabPanel', () =>
  jest.fn(() => <div>Mocked TutorialsTabPanel</div>)
);
jest.mock('../src/components/classroompage/MembersTabPanel', () =>
  jest.fn(() => <div>Mocked MembersTabPanel</div>)
);

describe('StudentClassroomPage', () => {
  const mockClassroom = {
    _id: '1',
    educators: [],
    course_code: 'CS101',
    name: 'Introduction to Computer Science',
    term: 'Fall 2024',
    instructor_code: '12345',
    join_code: '67890',
    tutorials: [],
    students: [],
    colour: 'blue',
    archived: false,
  };

  beforeEach(() => {
    (fetchClassroom as jest.Mock).mockImplementation((id, setClassroom) => {
      setClassroom(mockClassroom);
    });
  });

  it('renders the Navbar with correct header text', async () => {
    render(<StudentClassroomPage params={{ classroomid: '1' }} />);

    await waitFor(() => expect(fetchClassroom).toHaveBeenCalledWith('1', expect.any(Function)));
    expect(Navbar).toHaveBeenCalledWith(
      expect.objectContaining({
        headerText: `${mockClassroom.course_code} ${mockClassroom.name} ${mockClassroom.term}`,
      }),
      {}
    );
  });

  it('renders TutorialsTabPanel by default', async () => {
    render(<StudentClassroomPage params={{ classroomid: '1' }} />);

    await waitFor(() => expect(fetchClassroom).toHaveBeenCalledWith('1', expect.any(Function)));
    expect(screen.getByText('Mocked TutorialsTabPanel')).toBeInTheDocument();
  });

  it('switches to MembersTabPanel when Members tab is clicked', async () => {
    render(<StudentClassroomPage params={{ classroomid: '1' }} />);

    const membersTab = screen.getByText('Members');
    await userEvent.click(membersTab);

    expect(screen.getByText('Mocked MembersTabPanel')).toBeInTheDocument();
  });

  it('switches back to TutorialsTabPanel when Tutorials tab is clicked', async () => {
    render(<StudentClassroomPage params={{ classroomid: '1' }} />);

    const tutorialsTab = screen.getByText('Tutorials');
    const membersTab = screen.getByText('Members');

    // Switch to Members first
    await userEvent.click(membersTab);
    expect(screen.getByText('Mocked MembersTabPanel')).toBeInTheDocument();

    // Then back to Tutorials
    await userEvent.click(tutorialsTab);
    expect(screen.getByText('Mocked TutorialsTabPanel')).toBeInTheDocument();
  });
});
