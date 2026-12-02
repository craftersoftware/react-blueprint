import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

// Without this mock, importing @craftercms/experience-builder/react fails under Jest 27 with
// "Cannot find module 'rxjs/internal/observable/innerFrom'" from the nested @craftercms/studio-ui.
// Jest 27 doesn't honor rxjs's package "exports" map.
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
