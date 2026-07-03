import { Routes, Route } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Home from '../pages/Home';
import WhyUs from '../pages/WhyUs';
import Products from '../pages/Products';
import ProductDetails from '../pages/ProductDetails';
import GlobalExports from '../pages/GlobalExports';
import ApplicationPlatforms from '../pages/ApplicationPlatforms';
import Contact from '../pages/Contact';
import NotFound from '../pages/NotFound';
import Media from '../pages/Media';
import Blogs from '../pages/Blogs';
import BlogDetails from '../pages/BlogDetails';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<WhyUs />} />
        <Route path="products" element={<Products />} />
        <Route path="products/:slug" element={<ProductDetails />} />
        <Route path="global-exports" element={<GlobalExports />} />
        <Route path="application-platforms" element={<ApplicationPlatforms />} />
        <Route path="contact" element={<Contact />} />
        {/* Legacy redirects — keep for 404 prevention */}
        <Route path="manufacturing-excellence" element={<GlobalExports />} />
        <Route path="blogs" element={<Blogs />} />
        <Route path="blogs/:slug" element={<BlogDetails />} />
        <Route path="media" element={<Media />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
