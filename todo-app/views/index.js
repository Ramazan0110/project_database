// Добавление новой задачи
document.getElementById('addForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const nameInput = document.getElementById('nameInput');
  const name = nameInput.value.trim();
  if (!name) return;

  const response = await fetch('/items', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name }),
  });

  if (response.ok) {
    const item = await response.json();
    addItemToList(item);
    nameInput.value = '';
  }
});

// Удаление и редактирование задачи
document.getElementById('itemList').addEventListener('click', async (e) => {

  // Удаление
  if (e.target.classList.contains('deleteBtn')) {
    const li = e.target.closest('li');
    const id = li.dataset.id;

    const response = await fetch(`/items/${id}`, { method: 'DELETE' });

    if (response.status === 204) {
      li.remove();
    } else {
      alert('Ошибка при удалении');
    }
  }

  // Редактирование
  if (e.target.classList.contains('editBtn')) {
    const li = e.target.closest('li');
    const id = li.dataset.id;
    const span = li.querySelector('.itemText');
    const newName = prompt('Новое название:', span.textContent);
    if (!newName) return;

    const response = await fetch(`/items/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: newName }),
    });

    if (response.ok) {
      span.textContent = newName;
    } else {
      alert('Ошибка при редактировании');
    }
  }
});

// Добавить элемент в список на странице
function addItemToList(item) {
  const li = document.createElement('li');
  li.dataset.id = item.id;
  li.innerHTML = `
    <span class="itemText">${item.name}</span>
    <button class="editBtn">Редактировать</button>
    <button class="deleteBtn">Удалить</button>
  `;
  document.getElementById('itemList').appendChild(li);
}