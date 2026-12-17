// Ilovaning kirish nuqtasi: barcha sahifalar (route'lar) ro'yxati.
import {createRoot} from "react-dom/client";
import {createBrowserRouter, RouterProvider} from "react-router";
import './styles.css';
import MainLayout from "./features/common/components/MainLayout.tsx";
import ErrorPage from "./features/common/components/ErrorPage.tsx";
import LoginPage from "./features/auth/pages/LoginPage.tsx";
import SignupPage from "./features/auth/pages/SignupPage.tsx";
import HomePage from "./features/home/pages/HomePage.tsx";
import SearchPage from "./features/search/pages/SearchPage.tsx";
import WordPage from "./features/words/pages/WordPage.tsx";
import ListsPage from "./features/lists/pages/ListsPage.tsx";
import AdminLayout from "./features/admin/components/AdminLayout.tsx";
import RequireRole from "./features/admin/components/RequireRole.tsx";
import AdminOverviewPage from "./features/admin/pages/AdminOverviewPage.tsx";
import AdminWordsPage from "./features/admin/pages/AdminWordsPage.tsx";
import AdminWordEditPage from "./features/admin/pages/AdminWordEditPage.tsx";
import AdminDictionariesPage from "./features/admin/pages/AdminDictionariesPage.tsx";
import AdminStructurePage from "./features/admin/pages/AdminStructurePage.tsx";
import AdminUsersPage from "./features/admin/pages/AdminUsersPage.tsx";
import AdminRolesPage from "./features/admin/pages/AdminRolesPage.tsx";
import {ADMIN_ROLES} from "./features/admin/roles.ts";

const router = createBrowserRouter([
  {path: '/login', element: <LoginPage/>},
  {path: '/signup', element: <SignupPage/>},
  {
    path: '/',
    element: <MainLayout/>,
    errorElement: <ErrorPage/>,
    children: [
      {index: true, element: <HomePage/>},
      {path: 'search', element: <SearchPage/>},
      {path: 'words/:id', element: <WordPage/>},
      {path: 'lists', element: <ListsPage/>},
    ],
  },
  {
    path: '/admin',
    element: <AdminLayout/>,
    errorElement: <ErrorPage/>,
    children: [
      {index: true, element: <AdminOverviewPage/>},
      {path: 'words', element: <AdminWordsPage/>},
      {path: 'words/new', element: <AdminWordsPage key="new" isNew/>},
      {path: 'words/:id', element: <AdminWordEditPage/>},
      {path: 'dictionaries', element: <AdminDictionariesPage/>},
      {path: 'structure', element: <AdminStructurePage/>},
      {path: 'users', element: <RequireRole roles={ADMIN_ROLES} redirectTo="/admin"><AdminUsersPage/></RequireRole>},
      {path: 'roles', element: <RequireRole roles={ADMIN_ROLES} redirectTo="/admin"><AdminRolesPage/></RequireRole>},
    ],
  },
]);

createRoot(document.getElementById('root')!).render(<RouterProvider router={router}/>);
