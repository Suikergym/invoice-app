import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Landing from "./pages/Landing";
import Customers from "./pages/Customers";
import Invoices from "./pages/Invoices";
import Dashboard from "./pages/Dashboard";
import styled, { createGlobalStyle, keyframes } from "styled-components";

// Global styles
const GlobalStyle = createGlobalStyle`
  body {
    margin: 0;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    background-color: #f0f2f5;
  }
`;

// Page fade-in animation
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px);}
  to { opacity: 1; transform: translateY(0);}
`;

export default function App() {
  const [page, setPage] = useState("dashboard");

  return (
    <>
      <GlobalStyle />
      <AppContainer>
        <Navbar onMenuSelect={setPage} />
        <Main>
          {page === "dashboard" && <Dashboard />}
          {page === "customers" && <Customers />}
          {page === "invoices" && <Invoices />}
        </Main>
      </AppContainer>
    </>
  );
}

const AppContainer = styled.div`
  min-height: 100vh;
`;

const Main = styled.main`
  padding: 40px 20px;
  animation: ${fadeIn} 0.5s ease-out;
`;
