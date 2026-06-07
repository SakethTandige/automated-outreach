class EazyReachService {

    async findEmails(contacts) {

        console.log("Resolving emails...");

        return contacts.map(contact => ({
            ...contact,
            email: `${contact.name.toLowerCase().replace(" ", ".")}@${contact.company}`
        }));
    }
}

module.exports = new EazyReachService();