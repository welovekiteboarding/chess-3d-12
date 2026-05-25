import { render, screen } from '@testing-library/react';
import { RouterProvider, createMemoryRouter } from 'react-router-dom';

import { routes } from './router';

function renderRoute(initialEntry: string) {
  const router = createMemoryRouter(routes, {
    initialEntries: [initialEntry],
  });

  return render(
    <RouterProvider
      router={router}
      future={{
        v7_startTransition: true,
      }}
    />,
  );
}

describe('application routes', () => {
  test('renders the landing page with a launch action', () => {
    renderRoute('/');

    expect(
      screen.getByRole('heading', {
        name: /3d chess, built to grow/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', {
        name: /open the game shell/i,
      }),
    ).toHaveAttribute('href', '/game');
  });

  test('renders the game shell route', () => {
    renderRoute('/game');

    expect(
      screen.getByRole('heading', {
        name: /game shell/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByTestId('scene-viewport')).toBeInTheDocument();
  });
});
