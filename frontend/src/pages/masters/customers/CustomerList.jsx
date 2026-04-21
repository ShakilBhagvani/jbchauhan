import { useState } from "react";
import CustomerTable from "./components/CustomerTable";
import CustomerForm from "./CustomerForm";
import Modal from "../../../components/common/Modal";

const CustomerList = () => {
  const [customers, setCustomers] = useState([
    { id: 1, name: "John Doe", email: "john@mail.com" },
    { id: 2, name: "Jane Smith", email: "jane@mail.com" },
  ]);

  const [openModal, setOpenModal] = useState(false);
  const [editId, setEditId] = useState(null);

  // Open Add
  const handleAdd = () => {
    setEditId(null);
    setOpenModal(true);
  };

  // Open Edit
  const handleEdit = (id) => {
    setEditId(id);
    setOpenModal(true);
  };

  // Save (Add / Update)
  const handleSave = (data) => {
    if (editId) {
      // update
      const updated = customers.map((c) =>
        c.id === editId ? { ...c, ...data } : c
      );
      setCustomers(updated);
    } else {
      // add
      const newCustomer = {
        id: Date.now(),
        ...data,
      };
      setCustomers([...customers, newCustomer]);
    }

    setOpenModal(false);
  };

  // Delete
  const handleDelete = (id) => {
    const confirmDelete = window.confirm("Delete this customer?");
    if (!confirmDelete) return;

    setCustomers(customers.filter((c) => c.id !== id));
  };

  return (
    <div>
      <div className="flex justify-between mb-4">
        <h1 className="text-xl font-semibold">Customers</h1>

        <button
          onClick={handleAdd}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Add Customer
        </button>
      </div>

      <CustomerTable
        data={customers}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <Modal
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
        title={editId ? "Edit Customer" : "Add Customer"}
      >
        <CustomerForm
          customers={customers}
          editId={editId}
          onSave={handleSave}
          onClose={() => setOpenModal(false)}
        />
      </Modal>
    </div>
  );
};

export default CustomerList;