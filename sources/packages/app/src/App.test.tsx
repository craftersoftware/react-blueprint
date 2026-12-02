import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

// Without this mock, Jest can't load @craftercms/experience-builder/react because its nested
// @craftercms/studio-ui dependency fails to resolve or parse (e.g. rxjs/internal/observable/innerFrom).
jest.mock('@craftercms/experience-builder/react', () => ({
  ExperienceBuilder: ({ children }: { children?: React.ReactNode }) => <>{children}</>,
  RenderField: () => null,
  useGuestContext: () => undefined
}));

test('renders learn react link', () => {
  render(<App />);
  const appElement = screen.getByRole('main');
  expect(appElement).toBeInTheDocument();
});
