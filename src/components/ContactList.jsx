
const ContactList = ( { contacts } ) => {

    if(contacts.length === 0) {
        return (
            <div>
                There is no contact available!!
            </div>
        )
    }

    return (

        <div className="contact-list">
            <div className="contacts-grid">
                {contacts.map((contact) => (
                <div key={contact._id} className="contact-card">
                    <h3>{contact.name}</h3>
                    <p><strong>Email:</strong> {contact.email}</p>
                    <p><strong>Phone:</strong> {contact.phone}</p>
                    {contact.message && (
                    <p><strong>Message:</strong> {contact.message}</p>
                    )}
                </div>
                ))}
            </div>

        </div>
    )

}
export default ContactList ;