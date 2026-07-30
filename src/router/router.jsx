import { createBrowserRouter } from "react-router";
import App from "../App";
import AllMeetupPage from "../pages/AllMeetups/AllMeetups";
import NewMeetupPage from "../pages/NewMeetup/NewMeetup";
import FavoritesPage from "../pages/Favorites/Favorites";

const router = createBrowserRouter([
  
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <AllMeetupPage />,
      },
      {
        path: "new-meetup",
        element: <NewMeetupPage />,
      },
      {
        path: "favorites",
        element: <FavoritesPage />,
      },
    ],
  },
]);

export default router;