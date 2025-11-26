const queryTable = document.querySelector('#queryTable tbody');

let queryData = [
    {id: 1654, itens: ['square','pentagon','circle'], servico: 'Prioridade'},
    {id: 1655, itens: ['circle','pentagon','square', 'separator', 'square','circle', 'pentagon'], servico: 'Prioridade'}
];

function normalizeService(servico){
    return servico.toLowerCase().replace(/\s/g, '-');
}

function createRow(data){
    const row = document.createElement('tr');

    // - ID PEDIDO - 
    let tdID = document.createElement('td');
    tdID.textContent = data.id;
    row.appendChild(tdID);

    // - ITEM - 
    let tdItem = document.createElement('td'); 

    data.itens.forEach(itemClass => {
        let itemSpan = document.createElement('span');
        if (itemClass == 'separator'){
            itemSpan.textContent = ' | ';
        } else {
            itemSpan.classList.add('item', itemClass)
        }
        tdItem.appendChild(itemSpan);
    });
    row.appendChild(tdItem);

    // - SERVIÇO -
    let tdServico = document.createElement('td');
    let servicoSpan = document.createElement('span'); 

    servicoSpan.classList.add('servico', normalizeService(data.servico));
    servicoSpan.textContent = data.servico;

    tdServico.appendChild(servicoSpan);
    row.appendChild(tdServico);

    return row;
}

queryTable.innerHTML = '';

queryData.forEach(data => {
    const newRow = createRow(data);
    queryTable.appendChild(newRow);
});