import React from "react";
import styled from "styled-components";

export default function Navbar({ onMenuSelect }) {
  return (
    <Nav>
      <Brand>Mijn App</Brand>
      <Menu>
        <MenuItem onClick={() => onMenuSelect("dashboard")}>Home</MenuItem>
        <MenuItem onClick={() => onMenuSelect("customers")}>Klanten</MenuItem>
        <MenuItem onClick={() => onMenuSelect("invoices")}>Facturen</MenuItem>
      </Menu>
    </Nav>
  );
}

const Nav = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 25px;
  background-color: #222;
  color: #fff;
  box-shadow: 0 3px 8px rgba(0,0,0,0.2);
`;

const Brand = styled.h2`
  margin: 0;
  color: #00bcd4;
`;

const Menu = styled.ul`
  display: flex;
  gap: 25px;
  list-style: none;
`;

const MenuItem = styled.li`
  cursor: pointer;
  position: relative;
  transition: color 0.3s ease;

  &:hover {
    color: #00e5ff;
  }

  &:after {
    content: "";
    display: block;
    height: 2px;
    background: #00e5ff;
    transition: width 0.3s;
    width: 0;
    position: absolute;
    bottom: -4px;
    left: 0;
  }

  &:hover:after {
    width: 100%;
  }
`;