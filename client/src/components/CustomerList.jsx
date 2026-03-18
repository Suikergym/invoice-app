import styled from "styled-components";

export default function CustomerList({ customers, deleteCustomer, startEdit }) {
  return (
    <List>
      {customers.map(c => (
        <ListItem key={c._id}>
          <Info>
            {c.naam} | {c.adres} | {c.postcode} | {c.woonplaats} | {c.email} | {c.telefoon}
          </Info>
          <Actions>
            <ButtonEdit onClick={() => startEdit(c)}>Edit</ButtonEdit>
            <ButtonDelete onClick={() => deleteCustomer(c._id)}>Delete</ButtonDelete>
          </Actions>
        </ListItem>
      ))}
    </List>
  );
}

const List = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

const ListItem = styled.li`
  background-color: #fff;
  margin-bottom: 10px;
  padding: 15px;
  border-radius: 8px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 1px 5px rgba(0,0,0,0.1);
`;

const Info = styled.div`
  flex: 1;
`;

const Actions = styled.div`
  display: flex;
  gap: 10px;
`;

const Button = styled.button`
  padding: 5px 12px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;
`;

const ButtonEdit = styled(Button)`
  background-color: #ffc107;
  color: #fff;

  &:hover {
    background-color: #e0a800;
  }
`;

const ButtonDelete = styled(Button)`
  background-color: #f44336;
  color: #fff;

  &:hover {
    background-color: #d32f2f;
  }
`;