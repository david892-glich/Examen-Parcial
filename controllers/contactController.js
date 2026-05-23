const Contact = require('../models/contactModel');

// Fallback: almacenamiento en memoria cuando MongoDB no está disponible
let inMemoryContacts = [];
let nextId = 1;

// Detectar si MongoDB está disponible
const isMongoDBConnected = () => {
  return Contact.db && Contact.db.readyState === 1;
};

// Generar ID para almacenamiento en memoria
const generateId = () => '_' + nextId++;

exports.getAll = async (req, res) => {
  try {
    if (isMongoDBConnected()) {
      const contacts = await Contact.find().sort({ createdAt: -1 });
      res.status(200).json(contacts);
    } else {
      res.status(200).json(inMemoryContacts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
    }
  } catch (err) {
    console.error(err);
    res.status(200).json(inMemoryContacts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
  }
};

exports.getById = async (req, res) => {
  try {
    if (isMongoDBConnected()) {
      const contact = await Contact.findById(req.params.id);
      if (!contact) return res.status(404).json({ message: 'Contacto no encontrado' });
      res.status(200).json(contact);
    } else {
      const contact = inMemoryContacts.find(c => c._id === req.params.id);
      if (!contact) return res.status(404).json({ message: 'Contacto no encontrado' });
      res.status(200).json(contact);
    }
  } catch (err) {
    res.status(400).json({ message: 'ID inválido' });
  }
};

exports.create = async (req, res) => {
  try {
    const { name, email, phone, notes } = req.body;
    if (!name) return res.status(400).json({ message: 'El nombre es requerido' });
    
    if (isMongoDBConnected()) {
      const newContact = new Contact({ name, email, phone, notes });
      const saved = await newContact.save();
      res.status(201).json(saved);
    } else {
      const newContact = {
        _id: generateId(),
        name,
        email: email || '',
        phone: phone || '',
        notes: notes || '',
        createdAt: new Date()
      };
      inMemoryContacts.push(newContact);
      res.status(201).json(newContact);
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error creando contacto' });
  }
};

exports.update = async (req, res) => {
  try {
    if (isMongoDBConnected()) {
      const updated = await Contact.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
      if (!updated) return res.status(404).json({ message: 'Contacto no encontrado' });
      res.status(200).json(updated);
    } else {
      const idx = inMemoryContacts.findIndex(c => c._id === req.params.id);
      if (idx === -1) return res.status(404).json({ message: 'Contacto no encontrado' });
      inMemoryContacts[idx] = { ...inMemoryContacts[idx], ...req.body };
      res.status(200).json(inMemoryContacts[idx]);
    }
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: 'Error al actualizar' });
  }
};

exports.remove = async (req, res) => {
  try {
    if (isMongoDBConnected()) {
      const removed = await Contact.findByIdAndDelete(req.params.id);
      if (!removed) return res.status(404).json({ message: 'Contacto no encontrado' });
      res.status(200).json({ message: 'Contacto eliminado' });
    } else {
      const idx = inMemoryContacts.findIndex(c => c._id === req.params.id);
      if (idx === -1) return res.status(404).json({ message: 'Contacto no encontrado' });
      inMemoryContacts.splice(idx, 1);
      res.status(200).json({ message: 'Contacto eliminado' });
    }
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: 'ID inválido' });
  }
};
