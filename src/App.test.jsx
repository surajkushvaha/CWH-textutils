import { fireEvent, render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import App from './App';

test('converts text and counts words', () => {
  render(<App />);
  const box = screen.getByRole('textbox');
  fireEvent.change(box, { target: { value: 'hello  world' } });
  expect(screen.getByText('Words :').parentElement).toHaveTextContent('2');
  fireEvent.click(screen.getByText('Convert to Uppercase'));
  expect(box).toHaveValue('HELLO  WORLD');
  fireEvent.click(screen.getByText('Remove Extra Space'));
  expect(box).toHaveValue('HELLO WORLD');
  expect(screen.getByRole('alert')).toHaveTextContent('extra spaces removed!');
});

test('changes the colour of the page and the navbar', () => {
  const { container } = render(<App />);
  expect(document.body).toHaveClass('bg-primary', 'text-white');
  fireEvent.click(container.querySelector('.theme.bg-light'));
  expect(document.body).toHaveClass('bg-light', 'text-dark');
  expect(document.body).not.toHaveClass('bg-primary');
  expect(container.querySelector('nav')).toHaveClass('bg-light', 'navbar-light');
});
