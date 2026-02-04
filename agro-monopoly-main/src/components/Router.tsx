import { MemberProvider } from '@/integrations';
import { createBrowserRouter, RouterProvider, Navigate, Outlet } from 'react-router-dom';
import { ScrollToTop } from '@/lib/scroll-to-top';
import ErrorPage from '@/integrations/errorHandlers/ErrorPage';
import HomePage from '@/components/pages/HomePage';
import ComoJugarPage from '@/components/pages/ComoJugarPage';
import CreacionPage from '@/components/pages/CreacionPage';
import ReglasPage from '@/components/pages/ReglasPage';
import PreguntasPage from '@/components/pages/PreguntasPage';
import LoginPage from '@/components/pages/LoginPage';
import ProfilePage from '@/components/pages/ProfilePage';
import { MemberProtectedRoute } from '@/components/ui/member-protected-route';

// Layout component that includes ScrollToTop
function Layout() {
  return (
    <>
      <ScrollToTop />
      <Outlet />
    </>
  );
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <HomePage />,
        routeMetadata: {
          pageIdentifier: 'home',
        },
      },
      {
        path: "como-jugar",
        element: <ComoJugarPage />,
        routeMetadata: {
          pageIdentifier: 'como-jugar',
        },
      },
      {
        path: "creacion",
        element: <CreacionPage />,
        routeMetadata: {
          pageIdentifier: 'creacion',
        },
      },
      {
        path: "reglas",
        element: <ReglasPage />,
        routeMetadata: {
          pageIdentifier: 'reglas',
        },
      },
      {
        path: "preguntas",
        element: <PreguntasPage />,
        routeMetadata: {
          pageIdentifier: 'preguntas',
        },
      },
      {
        path: "login",
        element: <LoginPage />,
        routeMetadata: {
          pageIdentifier: 'login',
        },
      },
      {
        path: "profile",
        element: (
          <MemberProtectedRoute>
            <ProfilePage />
          </MemberProtectedRoute>
        ),
        routeMetadata: {
          pageIdentifier: 'profile',
        },
      },
      {
        path: "*",
        element: <Navigate to="/" replace />,
      },
    ],
  },
], {
  basename: import.meta.env.BASE_NAME,
});

export default function AppRouter() {
  return (
    <MemberProvider>
      <RouterProvider router={router} />
    </MemberProvider>
  );
}
