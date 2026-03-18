import React, { useState, useEffect } from "react";
import CustomerForm from "../components/CustomerForm";
import CustomerList from "../components/CustomerList";
import CustomerEdit from "../components/CustomerEdit";
import * as customerService from "../services/customerService";
import styled from "styled-components";

export default function Customers() {
  const [customers, setCustomers] = useState([]);
  const [editingCustomer, setEditingCustomer] = useState(null);

  const loadCustomers = async () => {
    try {
      const data = await customerService.fetchCustomers();
      setCustomers(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAdd = async (customer) => {
    await customerService.addCustomer(customer);
    loadCustomers();
  };

  const handleUpdate = async (id, customer) => {
    await customerService.updateCustomer(id, customer);
    loadCustomers();
  };

  const handleDelete = async (id) => {
    await customerService.deleteCustomer(id);
    loadCustomers();
  };

  const startEdit = (customer) => setEditingCustomer(customer);
  const closeModal = () => setEditingCustomer(null);

  useEffect(() => { loadCustomers(); }, []);

  return (
    <PageContainer>
      <h1>Klantenbeheer</h1>
      <CustomerForm addCustomer={handleAdd} />
      <CustomerList
        customers={customers}
        deleteCustomer={handleDelete}
        startEdit={startEdit}
      />
      {editingCustomer && (
        <CustomerEdit
          customer={editingCustomer}
          updateCustomer={handleUpdate}
          closeModal={closeModal}
        />
      )}
    </PageContainer>
  );
}

const PageContainer = styled.div`
  padding: 20px;
  max-width: 900px;
  margin: 0 auto;
`;