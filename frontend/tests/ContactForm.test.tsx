import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import ContactForm from '../src/components/ContactForm';

// Mock fetch globally
beforeEach(() => {
  global.fetch = jest.fn(() =>
    Promise.resolve({
      ok: true,
      json: () => Promise.resolve({ id: 1, full_name: 'Test User', email: 'test@example.com' }),
    }) as any
  );
});

afterEach(() => {
  jest.restoreAllMocks();
});

test('shows error when required fields are missing', async () => {
  render(<ContactForm />);
  const submit = screen.getByRole('button', { name: /отправить/i });
  fireEvent.click(submit);
  expect(await screen.findByText(/укажите ваше имя/i)).toBeInTheDocument();
});

test('submits form with valid data', async () => {
  render(<ContactForm />);
  fireEvent.change(screen.getByPlaceholderText(/Ваше имя/i), { target: { value: 'Тест' } });
  fireEvent.change(screen.getByPlaceholderText(/Email/i), { target: { value: 'test@example.com' } });
  fireEvent.click(screen.getByRole('button', { name: /отправить/i }));
  await waitFor(() => expect(screen.getByText(/заявка успешно отправлена/i)).toBeInTheDocument());
});