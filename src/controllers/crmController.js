import mongoose from "mongoose";
import { ContactSchema } from "../models/crmModel";

const Contact = mongoose.model("Contact", ContactSchema);

export async function addNewContact(req, res) {
  try {
    const contact = new Contact(req.body);
    const savedContact = await contact.save();
    res.json(savedContact);
  } catch (error) {
    res.send(error);
  }
}

export async function getAllContacts(req, res) {
  try {
    const contacts = await Contact.find({}); // get all contacts
    res.json(contacts);
  } catch (error) {
    res.send(error);
  }
}

export async function getContactWithID(req, res) {
  const contactId = req.params.contactId;
  try {
    const contact = await Contact.findById(contactId);
    res.json(contact);
  } catch (error) {
    res.send(error);
  }
}

export async function updateContact(req, res) {
  const contactId = req.params.contactId;
  try {
    const updatedContact = await Contact.findOneAndUpdate(
      { _id: contactId },
      req.body,
      { new: true }
    );
    res.json(updatedContact);
  } catch (error) {
    res.send(error);
  }
}

export async function deleteContact(req, res) {
  const contactId = req.params.contactId;
  try {
    await Contact.findByIdAndDelete({ _id: contactId });
    res.json({ message: "Deleted contact successfully" })
  } catch (error) {
    res.send(error);
  }
}
