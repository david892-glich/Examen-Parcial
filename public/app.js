const apiBase = '/api/contacts';

const $ = id => document.getElementById(id);

async function loadContacts() {
  try {
    const res = await fetch(apiBase);
    const data = await res.json();
    renderContacts(data);
  } catch (err) {
    console.error(err);
  }
}

function renderContacts(contacts) {
  const container = $('contacts-list');
  container.innerHTML = '';
  if (!contacts.length) {
    container.innerHTML = '<div class="text-muted">No hay contactos.</div>';
    return;
  }
  contacts.forEach(c => {
    const item = document.createElement('div');
    item.className = 'list-group-item contact-item';
    item.innerHTML = `
      <div class="contact-details">
        <strong>${escapeHtml(c.name)}</strong><br>
        <small class="text-muted">${c.email || ''} ${c.phone ? '· ' + c.phone : ''}</small>
      </div>
      <div class="contact-actions">
        <button class="btn btn-sm btn-outline-primary" data-id="${c._id}" onclick="startEdit('${c._id}')">Editar</button>
        <button class="btn btn-sm btn-outline-danger" onclick="deleteContact('${c._id}')">Eliminar</button>
      </div>
    `;
    container.appendChild(item);
  });
}

function escapeHtml(str) { return str ? str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;') : ''; }

async function submitForm(e) {
  e.preventDefault();
  const id = $('contact-id').value;
  const payload = {
    name: $('name').value.trim(),
    email: $('email').value.trim(),
    phone: $('phone').value.trim(),
    notes: $('notes').value.trim()
  };
  try {
    if (!payload.name) return alert('El nombre es requerido');
    if (id) {
      const res = await fetch(`${apiBase}/${id}`, { method: 'PUT', headers: { 'Content-Type':'application/json' }, body: JSON.stringify(payload) });
      if (!res.ok) throw new Error('Error actualizando');
      resetForm();
    } else {
      const res = await fetch(apiBase, { method: 'POST', headers: { 'Content-Type':'application/json' }, body: JSON.stringify(payload) });
      if (!res.ok) throw new Error('Error creando');
      resetForm();
    }
    await loadContacts();
  } catch (err) {
    console.error(err);
    alert('Ocurrió un error. Revisa la consola.');
  }
}

async function startEdit(id) {
  try {
    const res = await fetch(`${apiBase}/${id}`);
    if (!res.ok) throw new Error('No encontrado');
    const c = await res.json();
    $('contact-id').value = c._id;
    $('name').value = c.name;
    $('email').value = c.email || '';
    $('phone').value = c.phone || '';
    $('notes').value = c.notes || '';
    $('form-title').textContent = 'Editar Contacto';
    $('cancel-edit').hidden = false;
  } catch (err) { console.error(err); }
}

function resetForm() {
  $('contact-id').value = '';
  $('contact-form').reset();
  $('form-title').textContent = 'Crear Contacto';
  $('cancel-edit').hidden = true;
}

async function deleteContact(id) {
  if (!confirm('Eliminar contacto?')) return;
  try {
    const res = await fetch(`${apiBase}/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Error eliminando');
    await loadContacts();
  } catch (err) { console.error(err); alert('Error eliminando'); }
}

document.addEventListener('DOMContentLoaded', () => {
  loadContacts();
  $('contact-form').addEventListener('submit', submitForm);
  $('cancel-edit').addEventListener('click', resetForm);
});
