import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Layout from "./components/Layout";

import Home from "./pages/Home";
import Elections from "./pages/Elections";
import CreateElection from "./pages/CreateElection";
import Voting from "./pages/Voting";
import ChangeVote from "./pages/ChangeVote";
import Results from "./pages/Results";
import VoterAuthorisation from "./pages/VoterAuthorisation";
import AdminDashboard from "./pages/AdminDashboard";

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>

          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/admin"
            element={<AdminDashboard />}
          />

          <Route
            path="/elections"
            element={<Elections />}
          />

          <Route
            path="/create-election"
            element={<CreateElection />}
          />

          <Route
            path="/authorise-voter"
            element={<VoterAuthorisation />}
          />

          <Route
            path="/vote/:id"
            element={<Voting />}
          />

          <Route
            path="/change-vote/:id"
            element={<ChangeVote />}
          />

          <Route
            path="/results"
            element={<Results />}
          />

        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;