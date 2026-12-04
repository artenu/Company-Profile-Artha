import { createBrowserRouter, Navigate } from 'react-router-dom';
import { ABOUT_SECTION_LINKS, PAGE_PATHS } from '@/constants/navigation';
import { AboutPage } from '@/pages/AboutPage';
import { CareersPage } from '@/pages/CareersPage';
import { HomePage } from '@/pages/HomePage';
import { InsightArticlePage } from '@/pages/InsightArticlePage';
import { InsightPage } from '@/pages/InsightPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { SubsidiariesPage } from '@/pages/SubsidiariesPage';
import { MainLayout } from './layouts/MainLayout';

export const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      { path: PAGE_PATHS.home, element: <HomePage /> },
      { path: PAGE_PATHS.aboutArtha, element: <AboutPage /> },
      { path: PAGE_PATHS.milestone, element: <Navigate to={ABOUT_SECTION_LINKS.milestone} replace /> },
      { path: PAGE_PATHS.groupHolding, element: <Navigate to={ABOUT_SECTION_LINKS.groupHolding} replace /> },
      { path: PAGE_PATHS.subsidiaries, element: <SubsidiariesPage /> },
      { path: PAGE_PATHS.insight, element: <InsightPage /> },
      { path: `${PAGE_PATHS.insight}/:slug`, element: <InsightArticlePage /> },
      { path: PAGE_PATHS.careers, element: <CareersPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
