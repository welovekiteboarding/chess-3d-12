import { createBrowserRouter, type RouteObject } from 'react-router-dom';

import { AppShell } from '@/components/layout/AppShell';
import { GameShellPage } from '@/pages/GameShellPage';
import { HomePage } from '@/pages/HomePage';

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <AppShell />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: 'game',
        element: <GameShellPage />,
      },
    ],
  },
];

export const router = createBrowserRouter(routes);
