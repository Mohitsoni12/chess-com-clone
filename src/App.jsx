import React from "react";
import Layout from "./components/Layout";
import BotGame from "./pages/bot/BotGame";
import "./styles/global.css";

const App = () => {
  return (
    <Layout>
      <BotGame />
    </Layout>
  );
};

export default App;
