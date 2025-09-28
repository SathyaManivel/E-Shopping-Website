import HomePage from './pages/HomePage';
import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom'; //Outlet is used where to add child in a parent component
import ElectronicsPage from './pages/ElectronicsPage';
import BooksPage from './pages/BooksPage';
import ElectronicDetailsPage from './pages/ElectronicDetailsPage';
import BooksPageDetails from './pages/BooksPageDetails';
import PageLayoutComponent from './components/PageLayoutComponent';
import NotFoundPage from './pages/NotFoundPage';


// Accessing using react Routers
const router = createBrowserRouter([{ path: '/', element: <HomePage />, errorElement: <NotFoundPage/> }, //errorElement to show error page
{
  path: '/electronics', element: (
    // Using Components
    <PageLayoutComponent>
      <ElectronicsPage />
    </PageLayoutComponent>
  ),

  // Without Using Components

  // <div className='layout'>
    // <ElectronicsPage/>
    // <Outlet />
  // </div>

  children: [{ path: ":id", element: <ElectronicDetailsPage /> }]
},
{
  path: '/books', element: (
    // Using Components
    <PageLayoutComponent>
      <BooksPage />
    </PageLayoutComponent>),

  // Without Using Components

  // <div className='layout'>
  //   <BooksPage />
  //   <Outlet />
  // </div>,

  children: [{ path: ':id', element: <BooksPageDetails /> }]
}]);

export default function App() {
  return <RouterProvider router={router}></RouterProvider>
}