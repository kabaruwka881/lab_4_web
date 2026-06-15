import { useState } from "react";
import TableHead from './TableHead.js';
import TableBody from './TableBody.js';
import Filter from "./Filter.js";

const Table = (props) => {
    const [dataTable, setDataTable] = useState(props.data);

    const amountRows = props.pagination ? Number(props.amountRows) : dataTable.length;
    const n = Math.ceil(dataTable.length / amountRows);
    const arr = Array.from({ length: n }, (v, i) => i + 1);

    const [activePage, setActivePage] = useState(n);

    const updateDataTable = (value) => {
        setDataTable(value);
        setActivePage(Math.ceil(value.length / amountRows));
    };

    const changeActive = (event) => {
        setActivePage(Number(event.target.textContent));
    };

    const pages = arr.map((item, index) =>
        <span key={index} className={Number(activePage) === item ? "active-page" : ""} onClick={changeActive}>
            {item}
        </span>
    );
    
    return (
        <>
        <h4>Фильтры</h4>
        <Filter filtering={ updateDataTable } data={ dataTable } fullData={ props.data }/>
            <table>
                <TableHead head={Object.keys(props.data[0])} />
                <TableBody body={dataTable} amountRows={amountRows}
                    numPage={activePage} />
            </table>
            {props.pagination && <div className="pagination">
                {pages}
            </div>
            }
        </>
    )
}
export default Table;
