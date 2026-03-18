import { useState, useEffect } from "react";
import styled from "styled-components";

export default function CustomerEdit({ customer, updateCustomer, closeModal }) {
  const [form, setForm] = useState({
    naam: "",
    adres: "",
    postcode: "",
    woonplaats: "",
    email: "",
    telefoon: ""
  });

  useEffect(() => {
    if (customer) setForm(customer);
  }, [customer]);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = e => {
    e.preventDefault();
    updateCustomer(form._id, form);
    closeModal();
  };

  if (!customer) return null;

  return (
    <Overlay>
      <Modal>
        <h2>Edit Customer</h2>
        <Form onSubmit={handleSubmit}>
          {Object.keys(form)
            .filter(k => !["_id", "createdAt", "updatedAt"].includes(k))
            .map(key => (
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
          <Buttons>
            <Button type="submit">Update</Button>
            <ButtonCancel type="button" onClick={closeModal}>Cancel</ButtonCancel>
          </Buttons>
        </Form>
      </Modal>
    </Overlay>
  );
}

const Overlay = styled.div`
  position: fixed;
  top: 0; left: 0;
  width: 100%; height: 100%;
  background-color: rgba(0,0,0,0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 100;
`;

const Modal = styled.div`
  background-color: #fff;
  padding: 25px;
  border-radius: 10px;
  width: 400px;
  max-width: 90%;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const Field = styled.div`
  display: flex;
  flex-direction: column;

  label {
    margin-bottom: 4px;
    font-weight: bold;
  }

  input {
    padding: 8px;
    border-radius: 4px;
    border: 1px solid #ccc;

    &:focus {
      outline: none;
      border-color: #00bcd4;
    }
  }
`;

const Buttons = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 10px;
`;

const Button = styled.button`
  background-color: #00bcd4;
  color: #fff;
  padding: 8px 16px;
  border: none;
  border-radius: 5px;
  cursor: pointer;

  &:hover { background-color: #0097a7; }
`;

const ButtonCancel = styled(Button)`
  background-color: #f44336;

  &:hover { background-color: #d32f2f; }
`;