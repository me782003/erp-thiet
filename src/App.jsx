import "./App.css";
import DefaultLayout from "./Layout/Layout";
import AppRoutes from "./routes/AppRoutes";
import { UserProvider } from "./context/UserContext";




function App() {
  return (
    <UserProvider>
      <DefaultLayout>
        <AppRoutes />
      </DefaultLayout>

    </UserProvider>
  );
}

export default App;
