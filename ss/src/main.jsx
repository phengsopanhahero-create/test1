import "./index.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import MainLayout from "./layouts/MainLayout.jsx";
import { HomePage } from "./routes/HomePage.jsx";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import EventById from "./routes/EventById.jsx";
import NotFound from "./components/HttpVerbs/_404_NotFound.jsx";
import ListCeremonies from "./pages/ceremonies/ListCeremonies.jsx";
import '../i18n.js'
import AboutUs from "./routes/AboutUs.jsx";

const router = createBrowserRouter([
    {
        element: <MainLayout />,
        children: [
            {
                path: '/',
                element: <HomePage />
            },
            {
                path: '/events/:id',
                element: <EventById />
            },
            {
                path: '/ceremonies',
                element: <ListCeremonies />
            },
            {
                path: '/about-us',
                element: <AboutUs />
            },
            {
                path: '*',
                element: <NotFound />
            }
        ]
    }
])
createRoot(document.getElementById("root")).render(
    <StrictMode>
        <RouterProvider router={router} />
    </StrictMode>
);
