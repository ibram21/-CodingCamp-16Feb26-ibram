const addBtn = document.getElementById('addBtn');
const taskInput = document.getElementById('taskInput');
const dateInput = document.getElementById('dateInput');
const tableBody = document.getElementById('todoTableBody');
const noTaskMsg = document.getElementById('noTaskMsg');

addBtn.addEventListener('click', function() {
    if (taskInput.value.trim() === "" || dateInput.value === "") {
        alert("Mohon isi tugas dan tanggalnya!");
        return;
    }

    noTaskMsg.style.display = 'none';

    
    const tr = document.createElement('tr');
    tr.innerHTML = `
        <td>${taskInput.value}</td>
        <td>${dateInput.value}</td>
        <td>Pending</td>
        <td><button onclick="deleteRow(this)" style="background:red; color:white;">Hapus</button></td>
    `;

    tableBody.appendChild(tr);

    taskInput.value = "";
    dateInput.value = "";
});

function deleteRow(btn) {
    btn.parentElement.parentElement.remove();
    if (tableBody.children.length === 0) {
        noTaskMsg.style.display = 'block';
    }
}

document.getElementById('deleteAllBtn').addEventListener('click', function() {
    tableBody.innerHTML = "";
    noTaskMsg.style.display = 'block';
});