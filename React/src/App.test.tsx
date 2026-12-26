import { render } from '@testing-library/react';
import App from './App.tsx';

test('renders the employees grid', () => {
  const { container } = render(<App />);
  expect(container.querySelector('.dx-datagrid')).toBeTruthy();
});

test('renders the DevExtreme widget', () => {
  const { container } = render(<App />);
  expect(container.querySelector('.dx-widget')).toBeTruthy();
});
