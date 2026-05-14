async function loadCSV() {
    const response = await fetch('data.csv');
    const data = await response.text();

    const rows = data.trim().split('\n');
    const table = document.getElementById('csv-table');

    rows.forEach((row, index) => {
        const columns = row.split(',');
        const tr = document.createElement('tr');

        columns.forEach(col => {
            const cell = document.createElement(index === 0 ? 'th' : 'td');
            cell.innerText = col;
            tr.appendChild(cell);
        });

        if (index === 0) {
            table.querySelector('thead').appendChild(tr);
        } else {
            table.querySelector('tbody').appendChild(tr);
        }
    });
}

loadCSV();
