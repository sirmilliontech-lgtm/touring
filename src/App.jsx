import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { lazy, Suspense } from "react";
import "leaflet/dist/leaflet.css";


import { AppProvider } from "./context/AppContext";


import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Breadcrumbs from "./components/Breadcrumbs";
import LoadingSpinner from "./components/LoadingSpinner";
import ErrorBoundary from "./components/ErrorBoundary";
import ScrollToTop from "./components/ScrollToTop";


const Hero = lazy(() => import("./components/Hero"));
const QuickIntro = lazy(() => import("./components/QuickIntro"));
const FeaturedToursAndPackages = lazy(() => import("./components/FeaturedToursAndPackages"));
const WhyTravelWithUs = lazy(() => import("./components/WhyTravelWithUs"));
const Testimonials = lazy(() => import("./components/Testimonials"));
const BlogSection = lazy(() => import("./components/BlogSection"));
const Newsletter = lazy(() => import("./components/Newsletter"));
const BookingForm = lazy(() => import("./components/BookingForm"));


const AllToursAndPackages = lazy(() => import("./pages/AllToursAndPackages"));
const DestinationDetails = lazy(() => import("./pages/DestinationDetails"));
const BlogDetails = lazy(() => import("./pages/BlogDetails"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const NotFound = lazy(() => import("./pages/NotFound"));


export const ROUTES = {
  HOME: "/",
  DESTINATIONS: "/destinations",
  DESTINATION_DETAIL: "/destinations/:slug",
  PACKAGES: "/packages",
  BLOG: "/blog",
  BLOG_DETAIL: "/blog/:id",
  ABOUT: "/about",
  CONTACT: "/contact",
  BOOKING: "/booking",
};


function BreadcrumbWrapper() {
  const location = useLocation();
  const isHome = location.pathname === ROUTES.HOME;
  return !isHome ? (
    <div className="container mx-auto px-4 mt-4">
      <Breadcrumbs />
    </div>
  ) : null;
}


function HomePage() {
  return (
    <main>
      <section id="home">
        <Suspense fallback={<LoadingSpinner />}>
          <Hero />
        </Suspense>
      </section>

      <section id="intro">
        <Suspense fallback={<LoadingSpinner />}>
          <QuickIntro />
        </Suspense>
      </section>

      <section id="tours-packages">
        <Suspense fallback={<LoadingSpinner />}>
          <FeaturedToursAndPackages />
        </Suspense>
      </section>

      <section id="why-travel">
        <Suspense fallback={<LoadingSpinner />}>
          <WhyTravelWithUs />
        </Suspense>
      </section>

      <section id="testimonials">
        <Suspense fallback={<LoadingSpinner />}>
          <Testimonials />
        </Suspense>
      </section>

      <section id="blog">
        <Suspense fallback={<LoadingSpinner />}>
          <BlogSection />
        </Suspense>
      </section>

      <section id="newsletter">
        <Suspense fallback={<LoadingSpinner />}>
          <Newsletter />
        </Suspense>
      </section>

      <section
        id="booking"
        className="container section bg-[var(--color-accent)] rounded-2xl shadow-md py-16"
      >
        <h2 className="text-3xl font-semibold text-[var(--color-secondary)] mb-6 text-center">
          Book Your Adventure
        </h2>
        <div className="max-w-3xl mx-auto">
          <Suspense fallback={<LoadingSpinner />}>
            <BookingForm />
          </Suspense>
        </div>
      </section>
    </main>
  );
}


export default function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <Router>
          <div className="min-h-screen font-sans bg-white scroll-smooth">
            <ScrollToTop />
            <Navbar />
            <BreadcrumbWrapper />

            <Routes>
             
              <Route
                path={ROUTES.HOME}
                element={
                  <Suspense fallback={<LoadingSpinner />}>
                    <HomePage />
                  </Suspense>
                }
              />

           
              <Route
                path={ROUTES.PACKAGES}
                element={
                  <Suspense fallback={<LoadingSpinner />}>
                    <AllToursAndPackages />
                  </Suspense>
                }
              />

             
              <Route
                path={ROUTES.DESTINATION_DETAIL}
                element={
                  <Suspense fallback={<LoadingSpinner />}>
                    <DestinationDetails />
                  </Suspense>
                }
              />

              
              <Route
                path={ROUTES.BLOG_DETAIL}
                element={
                  <Suspense fallback={<LoadingSpinner />}>
                    <BlogDetails />
                  </Suspense>
                }
              />

              
              <Route
                path={ROUTES.ABOUT}
                element={
                  <Suspense fallback={<LoadingSpinner />}>
                    <AboutPage />
                  </Suspense>
                }
              />
              <Route
                path={ROUTES.CONTACT}
                element={
                  <Suspense fallback={<LoadingSpinner />}>
                    <ContactPage />
                  </Suspense>
                }
              />
           
              <Route
                path="*"
                element={
                  <Suspense fallback={<LoadingSpinner />}>
                    <NotFound />
                  </Suspense>
                }
              />
            </Routes>

            <Footer />
          </div>
        </Router>
      </AppProvider>
    </ErrorBoundary>
  );
}
