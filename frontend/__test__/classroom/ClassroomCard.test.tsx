import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import ClassroomCard from '@/src/components/classroomcard/ClassroomCard';

jest.mock('next/navigation', () => ({
    useRouter() {
      return {
        push: jest.fn(() => Promise.resolve(true)),
      };
    },
    usePathname: () => "localhost:3000/educator",
  }));

  describe('ClassroomCard', () => {
    it('ClassroomCard', async () => {
      render(<ClassroomCard classroom={{
        classroom_id: '1',
        code: 'CHEM1001',
        name: 'Introductory Chemistry',
        term: '24T3',
        colour: '#ffaa11',
        archived: false,
      }}/>);

      expect(screen.getByText('CHEM1001')).toBeInTheDocument();
      expect(screen.getByText('Introductory Chemistry')).toBeInTheDocument();

    });
  });