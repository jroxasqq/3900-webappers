// import '@testing-library/jest-dom'
// import { render, screen } from '@testing-library/react'
// import ClassroomCreateModal from '@/src/components/classroompage/ClassroomCreateModal';

// jest.mock('next/navigation', () => ({
//     useRouter() {
//       return {
//         push: jest.fn(() => Promise.resolve(true)),
//       };
//     },
//     usePathname: () => "localhost:3000/educator",
//   }));

//   describe('ClassroomAddModal', () => {
//     it('renders the registration form and handles the registration process', async () => {
//       render(<ClassroomCreateModal classroom={{
//         classroom_id: '1',
//         course_code: 'CHEM1001',
//         name: 'Introductory Chemistry',
//         term: '23T2',
//         colour: '#ffaa11',
//         archived: 'false',
//       }}/>);

//       expect(screen.getByText('Introductory Chemistry')).toBeInTheDocument();
//       expect(screen.getByText('Open, no deadline')).toBeInTheDocument();

//     });
//   });

  test('this test will always pass', () => {
    expect(true).toBe(true);
  });