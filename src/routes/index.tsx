import Home from '@pages/Home';
import Loading from '@components/common/Loading';
import PageNotFoundView from '@components/common/PageNotFoundView';
import MainLayout from '@layouts/Layout';
import DappTest from '@pages/DappTest';
import { Suspense } from 'react';
import { RouteObject } from 'react-router-dom';
const Layout = () => (
  <Suspense fallback={<Loading />}>
    <MainLayout />
  </Suspense>
);

//懒加载

const Routes: RouteObject[] = [];

const mainRoutes = {
  path: '/',
  element: <Layout />,
  children: [
    { path: '*', element: <PageNotFoundView /> },
    { path: '/', element: <Home /> },
    { path: '/dapp', element: <DappTest /> },
    { path: '404', element: <PageNotFoundView /> },
  ],
};

Routes.push(mainRoutes);

export default Routes;
