import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

// Keep the ESM-only experience-builder dependency tree (react-intl, studio-ui, uuid, prettier plugins, etc.)
// out of the Jest module graph rather than transforming all of it.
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
