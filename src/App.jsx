import { useState, useEffect } from "react";
import axios from "axios";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";
import "./App.css";

function App() {
  const [contacts, setContacts] = useState([]);
  const API_URL = import.meta.env.VITE_API_URL;
  console.log(API_URL) ;
  useEffect(() => {
    const loadContacts = async () => {
      try {
        const response = await axios.get(`${API_URL}/contacts`);

        setContacts(response.data.data || response.data);
      } catch (error) {
        console.error("Failed to load contacts:", error);
      }
    };

    loadContacts();
  }, [API_URL]);

  const addContact = (newContact) => {
    setContacts((prev) => [newContact, ...prev]);
  };

  return (
    <div className="container">
      <ContactForm onAdd={addContact} />
      <ContactList contacts={contacts} />
    </div>
  );
}

export default App;
