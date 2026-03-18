import { useState } from "react";
import styled from "styled-components";

export default function CustomerForm({ addCustomer }) {
  const [form, setForm] = useState({
    naam: "",
    adres: "",
    postcode: "",
    woonplaats: "",
    email: "",
    telefoon: ""
  });

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = e => {
    e.preventDefault();
    addCustomer(form);
    setForm({ naam: "", adres: "", postcode: "", woonplaats: "", email: "", telefoon: "" });
  };

  return (
    <FormContainer onSubmit={handleSubmit}>
      {Object.keys(form).map(key => (
        <Field key={key}>
          <label>{key.charAt(0).toUpperCase() + key.slice(1)}</label>
          <input
            type="text"
            name={key}
            value={form[key]}
            onChange={handleChange}
            required
          />
        </Field>
      ))}
      <Button type="submit">Add Customer</Button>
    </FormContainer>
  );
}

const FormContainer = styled.form`
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
  margin-bottom: 30px;
  background-color: #fff;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
`;

const Field = styled.div`
  flex: 1 1 250px;
  display: flex;
  flex-direction: column;

  label {
    margin-bottom: 5px;
    font-weight: bold;
  }

  input {
    padding: 8px 10px;
    border-radius: 4px;
    border: 1px solid #ccc;
    &:focus {
      outline: none;
      border-color: #00bcd4;
    }
  }
`;

const Button = styled.button`
  background-color: #00bcd4;
  color: #fff;
  padding: 10px 20px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  align-self: flex-end;
  margin-top: 20px;

  &:hover {
    background-color: #0097a7;
  }
`;