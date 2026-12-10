import { HashRouter, Routes, Route } from 'react-router-dom';
import Layout from '../layouts/layout';
import Home from '../pages/home/Home';
import NotFoundError from '../pages/NotFound/NotFoundError';

const AppRoutes = () => {
    return (
        <HashRouter>
            <Routes>
                <Route path="/" element={<Layout />}>
                    {/* /projects, /skills... open the home page scrolled to that section */}
                    <Route path=":section?" element={<Home />} />
                    <Route path="*" element={<NotFoundError />} />
                </Route>
            </Routes>
        </HashRouter>
    )
}

export default AppRoutes;
