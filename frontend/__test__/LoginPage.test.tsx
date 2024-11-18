import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axios from 'axios';
import Login from '../src/app/login/page';
import { useRouter } from 'next/navigation';

jest.mock('axios');
jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
}));

describe('Login', () => {
  const mockedPush = jest.fn();
  
  beforeEach(() => {
    (useRouter as jest.Mock).mockReturnValue({
      push: mockedPush,
    });

    jest.spyOn(window.localStorage.__proto__, 'setItem').mockImplementation(() => {});
    render(<Login />);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('allows the user to log in with valid credentials', async () => {
    const emailInput = screen.getByPlaceholderText('email (z1234567@ad.unsw.edu.au)');
    const passwordInput = screen.getByPlaceholderText('password');
    const loginButton = screen.getByText('LOG IN');

    (axios.post as jest.Mock).mockResolvedValue({
      data: { token: 'fakeToken', user_id: '123', role: 'student' },
    });

    await userEvent.type(emailInput, 'z1111111@ad.unsw.edu.au');
    await userEvent.type(passwordInput, 'edu');
    await userEvent.click(loginButton);

    expect(axios.post).toHaveBeenCalledWith(expect.any(String), {
      email: 'z1111111@ad.unsw.edu.au',
      password: 'edu',
    });

    expect(localStorage.setItem).toHaveBeenCalledWith('token', 'fakeToken');
    expect(localStorage.setItem).toHaveBeenCalledWith('userId', '123');
    expect(mockedPush).toHaveBeenCalledWith('/student');
  });

  it('displays an error message for invalid email', async () => {
    const emailInput = screen.getByPlaceholderText('email (z1234567@ad.unsw.edu.au)');
    const passwordInput = screen.getByPlaceholderText('password');
    const loginButton = screen.getByText('LOG IN');

    (axios.post as jest.Mock).mockRejectedValue({
      response: { data: { error: 'Invalid email or password' } },
    });

    await userEvent.type(emailInput, 'invalidemail@unsw.edu.au');
    await userEvent.type(passwordInput, 'password123');
    await userEvent.click(loginButton);

    expect(screen.getByText('Invalid email or password')).toBeInTheDocument();
  });

  it('displays an error message for empty password', async () => {
    const emailInput = screen.getByPlaceholderText('email (z1234567@ad.unsw.edu.au)');
    const loginButton = screen.getByText('LOG IN');

    await userEvent.type(emailInput, 'z1234567@ad.unsw.edu.au');
    await userEvent.click(loginButton);

    expect(screen.getByText('Invalid email or password')).toBeInTheDocument();
  });
});
