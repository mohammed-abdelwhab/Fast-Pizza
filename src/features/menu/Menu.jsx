import { useLoaderData } from "react-router-dom";
import { getMenu } from "../../services/apiRestaurant";
import MenuItem from "./MenuItem";

// 1. Loading Data using loader function that is passed to the createBrowserRouter() function in the App.jsx
export async function loader() {
  const data = await getMenu();
  return data;
}

function Menu() {
  // 2. Consuming the loaded data to render the menu items using the custom hook from react router
  const menu = useLoaderData();

  return (
    <ul className="grid grid-cols-2 gap-gutter-mobile sm:grid-cols-3 sm:gap-gutter-tablet lg:grid-cols-4 lg:gap-gutter">
      {menu.map((item) => (
        <MenuItem pizza={item} key={item.id} />
      ))}
    </ul>
  );
}

export default Menu;
