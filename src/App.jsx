// App.jsx
import { BrowserRouter as Router, Route, Switch } from "react-router-dom";
import Login from "./components/Login"; // Adjust the path based on your actual folder structure
import Dashboard from "./components/Dashboard"; // Adjust the path based on your actual folder structure

function App() {
  return (
    <Router>
      <Switch>
        <Route path="/dashboard" component={Dashboard} />
        <Route path="/" component={Login} />
      </Switch>
    </Router>
  );
}

export default App;
