import { Route, Routes } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { SmoothScrollProvider } from '@/components/motion/SmoothScrollProvider';
import { HomePage } from '@/pages/HomePage';
import { RestaurantPage } from '@/pages/RestaurantPage';
import { FoodDetailPage } from '@/pages/FoodDetailPage';
import { BurgerBuilderPage } from '@/pages/BurgerBuilderPage';
import { GroceryPage } from '@/pages/GroceryPage';
import { GroceryDetailPage } from '@/pages/GroceryDetailPage';
import { CheckoutPage } from '@/pages/CheckoutPage';
import { OrderConfirmationPage } from '@/pages/OrderConfirmationPage';
import { AuthPage } from '@/pages/AuthPage';
import { AccountPage } from '@/pages/AccountPage';
import { FavoritesPage } from '@/pages/FavoritesPage';
import { AboutPage } from '@/pages/AboutPage';
import { AdminDashboardPage } from '@/pages/admin/AdminDashboardPage';
import { PhasePlaceholderPage } from '@/pages/PhasePlaceholderPage';

export function App() {
  return (
    <SmoothScrollProvider>
      <Routes>
        {/* Separate Full-Screen Interfaces (No Customer Navbar / Footer) */}
        <Route path="/admin" element={<AdminDashboardPage />} />
        <Route path="/login" element={<AuthPage mode="login" />} />
        <Route path="/register" element={<AuthPage mode="register" />} />

        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/restaurant" element={<RestaurantPage />} />
          <Route path="/restaurant/:id" element={<FoodDetailPage />} />
          <Route path="/burger-builder" element={<BurgerBuilderPage />} />
          <Route path="/grocery" element={<GroceryPage />} />
          <Route path="/grocery/:id" element={<GroceryDetailPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/order-confirmation/:orderNumber" element={<OrderConfirmationPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="/account" element={<AccountPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route
            path="*"
            element={
              <PhasePlaceholderPage
                phase="404"
                title="Page Not Found"
                description="Looks like Chef Bunzo took a wrong turn in the kitchen. Let's head back to the homepage."
                accent="red"
              />
            }
          />
        </Route>
      </Routes>
    </SmoothScrollProvider>
  );
}

export default App;
