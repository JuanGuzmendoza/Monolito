import { paintSidebar } from './Components/Sidebar.js';
const API_URL = 'http://localhost:3000/customers'; // Ajusta tu endpoint

// Elementos
const form = document.getElementById('customer-form');
const cancelBtn = document.getElementById('cancel-edit');
const tableBody = document.querySelector('#customers-table tbody');

// ==================== INICIO ====================
document.addEventListener('DOMContentLoaded', async function () {
    paintSidebar()
    await loadCustomers();
});


// Cargar clientes
async function loadCustomers() {
  try {
    const res = await fetch(API_URL);
    const customers = await res.json();

    tableBody.innerHTML = '';
    customers.forEach(c => {
      const row = `
        <tr>
          <td>${c.customer_id}</td>
          <td>${c.full_name}</td>
          <td>${c.identification_number || ''}</td>
          <td>${c.address || ''}</td>
          <td>${c.phone || ''}</td>
          <td>${c.email || ''}</td>
          <td>
            <button class="btn btn-sm btn-warning" onclick="editCustomer(${c.customer_id})">Editar</button>
            <button class="btn btn-sm btn-danger" onclick="deleteCustomer(${c.customer_id})">Eliminar</button>
          </td>
        </tr>
      `;
      tableBody.innerHTML += row;
    });
  } catch (err) {
    console.error('Error cargando clientes:', err);
  }
}

// Guardar o actualizar cliente
form.addEventListener('submit', async e => {
  e.preventDefault();

  const id = form.customer_id.value;

  const customerData = {
    full_name: form.full_name.value,
    identification_number: form.identification_number.value,
    address: form.address.value,
    phone: form.phone.value,
    email: form.email.value
  };

  const method = id ? 'PUT' : 'POST';
  const url = id ? `${API_URL}/${id}` : API_URL;

  try {
    await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(customerData)
    });
    resetForm();
    loadCustomers();
  } catch (err) {
    console.error('Error guardando cliente:', err);
  }
});

// Editar cliente
async function editCustomer(id) {
  try {
    const res = await fetch(`${API_URL}/${id}`);
    const customer = await res.json();

    form.customer_id.value = customer.customer_id;
    form.full_name.value = customer.full_name;
    form.identification_number.value = customer.identification_number || '';
    form.address.value = customer.address || '';
    form.phone.value = customer.phone || '';
    form.email.value = customer.email || '';
  } catch (err) {
    console.error('Error cargando cliente:', err);
  }
}

// Eliminar cliente
async function deleteCustomer(id) {
  if (!confirm('¿Seguro que deseas eliminar este cliente?')) return;
  try {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    loadCustomers();
  } catch (err) {
    console.error('Error eliminando cliente:', err);
  }
}

// Cancelar edición
cancelBtn.addEventListener('click', resetForm);

function resetForm() {
  form.customer_id.value = '';
  form.reset();
}


