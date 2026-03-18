import React from "react";
import styled, { keyframes } from "styled-components";

const slideUp = keyframes`
  from { transform: translateY(30px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
`;

export default function Landing() {
  return (
    <Container>
      <Title>Welkom bij de Klantenbeheer App</Title>
      <Subtitle>Klik in het menu op "Klanten" om klanten te beheren.</Subtitle>
    </Container>
  );
}

const Container = styled.div`
  text-align: center;
  padding: 80px 20px;
  animation: ${slideUp} 0.6s ease-out;
`;

const Title = styled.h1`
  font-size: 2.8rem;
  color: #00bcd4;
  margin-bottom: 20px;
`;

const Subtitle = styled.p`
  font-size: 1.2rem;
  color: #555;
`;