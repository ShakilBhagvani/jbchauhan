import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import CustomerFormFields from "./components/CustomerFormFields";

const CustomerForm = ({ customers, editId, onSave, onClose }) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
  });

  useEffect(() => {
    if (editId) {
      const existing = customers.find((c) => c.id === editId);
      if (existing) setForm(existing);
    }
  }, [editId, customers]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email) {
      toast.error("All fields are required");
      return;
    }

    onSave(form);

    if (editId) {
      toast.success("Customer updated successfully");
    } else {
      toast.success("Customer added successfully");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <CustomerFormFields form={form} setForm={setForm} />

      <div className="flex gap-3 mt-4">
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Save
        </button>

        <button
          type="button"
          onClick={onClose}
          className="bg-gray-400 text-white px-4 py-2 rounded"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default CustomerForm;