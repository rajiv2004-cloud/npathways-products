import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { AuthProvider } from "@/context/AuthContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Cart from "@/components/Cart";

export const metadata = {
  title: "NPathways Global - Empowering Global Ambitions",
  description: "Your trusted partner for global education consulting, career guidance, and visa assistance. Digital products and consultancy services for students and professionals.",
  keywords: "education consulting, career guidance, visa assistance, study abroad, global career, SOP writing, psychometric profiling",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <CartProvider>
            <Header />
            <Cart />
            <main style={{ paddingTop: 'var(--header-height)', minHeight: '100vh' }}>
              {children}
            </main>
            <Footer />
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
