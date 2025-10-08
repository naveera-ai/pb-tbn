import React, { cloneElement } from "react";
import PropTypes from "prop-types";
import { notLodashGet } from "../../../helpers/utils";

const Table = props => {
  const { element } = props;
  const columnHeads = notLodashGet(element, "header", []);
  const bodyRows = notLodashGet(element, "rows", []);

  return (
    <>
      <thead>
        <tr>
          {columnHeads.map(e => (
            <th key={e._id}>{e.content}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {bodyRows.map((e, index) => (
          <tr key={index}>
            {e.map(cell => (
              <td key={cell._id}>{cell.content}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </>
  );
};

Table.propTypes = {
  element: PropTypes.object
};

export default Table;
