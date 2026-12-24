import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the portfolio and its main sections', () => {
  render(<App />);
  expect(screen.getByText('$kills')).toBeInTheDocument();
  expect(screen.getByText('爪y Works')).toBeInTheDocument();
  expect(screen.getByText('@bout Me')).toBeInTheDocument();
});
