tableBody = document.querySelector('#historyTable tbody');

let orderData = [
    { id: 1654, status: 'Concluído', itens: ['square', 'pentagon', 'circle'], cliente: 'Nycolas Prado' },
    { id: 1655, status: 'Em Fila', itens: ['circle', 'pentagon', 'square', 'separator', 'square', 'circle', 'pentagon'], cliente: 'Diego Kaviski' },
    { id: 1656, status: 'Enviado', itens: ['square', 'circle', 'pentagon'], cliente: 'Guilherme Alquieri' },
    { id: 1657, status: 'Rascunho', itens: ['pentagon', 'circle', 'square'], cliente: 'Juliano Lesinski' },
];

function normalizeStatus(status){
    return status.toLowerCase().replace(/\s/g, '').replace('í','i').replace('ã','a').replace('ç','c');
}

function createRow(data){
    const row = document.createElement('tr');

    // - ID PEDIDO -
    let tdID = document.createElement('td');
    tdID.textContent = data.id;
    row.appendChild(tdID);

    // - STATUS -
    let tdStatus = document.createElement('td');
    let statusSpan = document.createElement('span');

    statusSpan.classList.add('status', normalizeStatus(data.status));
    statusSpan.textContent = data.status;

    tdStatus.appendChild(statusSpan);
    row.appendChild(tdStatus);

    // - ITEM -
    let tdItem = document.createElement('td');

    data.itens.forEach(itemClass => {
        let itemSpan = document.createElement('span');
        if (itemClass == 'separator'){
            itemSpan.textContent = ' | ';
            // adicionar classe CSS para estilizar o '|'
        } else {
            itemSpan.classList.add('item', itemClass)
        }
        tdItem.appendChild(itemSpan);
    });
    row.appendChild(tdItem);

    /// - CLIENTE -
    let tdClient = document.createElement('td');
    tdClient.textContent = data.cliente;
    row.appendChild(tdClient);

    return row;
}

tableBody.innerHTML = ''; // Limpar linhas de exemplo

orderData.forEach(data => {
    const newRow = createRow(data);
    tableBody.appendChild(newRow);
});
