import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { isValidName, isValidEmail, isValidPassword } from '../src/app/register/student/page';
import StudentRegistration from '../src/app/register/student/page';
// import { useRouter } from 'next/navigation';

jest.mock('next/navigation', () => ({
  useRouter() {
    return {
      push: jest.fn(),
    };
  },
}));

describe('StudentRegistration', () => {
  beforeEach(() => {
    render(<StudentRegistration />);
  });

  it('renders the registration form', () => {
    expect(screen.getByText('Register as a student')).toBeInTheDocument();
  });

  it('validates the name correctly', () => {
    const validName = "Emma Smith";
    expect(isValidName(validName)).toBe(true);
    const invalidName = "";
    expect(isValidName(invalidName)).toBe(false);
  });

  it('validates the email correctly', () => {
    const validEmail = "z8888815@ad.unsw.edu.au";
    expect(isValidEmail(validEmail)).toBe(true);
    const invalidEmail = "emma@nonunsw.edu";
    expect(isValidEmail(invalidEmail)).toBe(false);
  });

  it('validates the password correctly', () => {
    const validPassword = "password123";
    expect(isValidPassword(validPassword)).toBe(true);
    const invalidPassword = "";
    expect(isValidPassword(invalidPassword)).toBe(false);
  });

  it('displays error for invalid email', async () => {
    const emailInput = screen.getByPlaceholderText('email (z1234567@ad.unsw.edu.au)');
    const registerButton = screen.getByText('REGISTER');

    await userEvent.type(emailInput, 'invalid@email.com');
    await userEvent.click(registerButton);

    expect(screen.getByText('Invalid name, email or password')).toBeInTheDocument();
  });

  it('displays error for invalid password', async () => {
    screen.getByPlaceholderText('password');
    const registerButton = screen.getByText('REGISTER');

    await userEvent.click(registerButton);

    expect(screen.getByText('Invalid name, email or password')).toBeInTheDocument();
  });

  it('displays error for invalid name', async () => {
    screen.getByPlaceholderText('name');
    const registerButton = screen.getByText('REGISTER');
    await userEvent.click(registerButton);

    expect(screen.getByText('Invalid name, email or password')).toBeInTheDocument();
  });

  //useRouter()
});
