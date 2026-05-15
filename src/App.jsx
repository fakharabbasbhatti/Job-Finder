import Navbar from "./components/common/Navbar";
import Cricket from "./pages/Cricket";
import ExpenseTracker from "./pages/ExpenseTracker";
import AppRoutes from "./routes/AppRoutes";

function App() {
  return (
    <>
    {/* <ExpenseTracker/> */}
      <Navbar />
      <AppRoutes />
      {/* <Cricket/> */}
    </>
  );
}

export default App;
