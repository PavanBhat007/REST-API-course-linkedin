import { addNewContact, deleteContact, getAllContacts, getContactWithID, updateContact } from "../controllers/crmController";

const routes = (app) => {
  app
    .route("/contact")
    .get(getAllContacts) // get all contacts
    .post(addNewContact); // create new conatct

  app
    .route("/contact/:contactId")
    .get(getContactWithID) // get specific contact
    .put(updateContact) // update specific contact
    .delete(deleteContact); // delete specific contact
};

export default routes;
