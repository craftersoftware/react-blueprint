import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

// @craftercms/experience-builder ships ESM-style source, and its dependency tree includes
// ESM-only packages such as uuid and @prettier/plugin-xml. Mocking it keeps that tree out of the test.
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
