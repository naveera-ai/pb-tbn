import React, { useEffect, useState } from 'react';
import PropTypes from '@arc-fusion/prop-types';
import Add1 from "../../../resources/images/add1.png";
import Add2 from "../../../resources/images/add2.png";
import Img3 from "../../../resources/images/add3.png";

const Lifefacts = ({ customFields }) => {
  const [dogFacts, setDogFacts] = useState([]);

  useEffect(() => {
    const fetchDogFacts = async () => {
      try {
        const response = await fetch(
          `https://dogapi.dog/api/v2/facts?limit=${customFields.factsLimit} || '1'`
        );
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setDogFacts(data.data || []);
      } catch (error) {
        console.error("Error fetching dog facts:", error);
      }
    };

    fetchDogFacts();
  }, [customFields.factsLimit]);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h6 style={{ fontWeight: "bold", textAlign: "center", color: "#CF0000" }}>Life Facts</h6>
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
        }}
      >
        <thead>
          <tr
            style={{
              backgroundColor: "#CF0000",
              color: "white",
              textAlign: "left",
            }}
          >
            <th style={{ padding: "10px" }}>ID</th>
            <th style={{ padding: "10px" }}>Type</th>
            <th style={{ padding: "10px" }}>Fact</th>
          </tr>
        </thead>
        <tbody>
          {dogFacts.length > 0 ? (
            dogFacts.map((fact) => (
              <tr
                key={fact.id}
                style={{
                  backgroundColor: "#f9f9f9",
                  borderBottom: "1px solid #ddd",
                }}
              >
                <td style={{ padding: "10px" }}>
                  <div class="single_sidebar">
                    <img src={Add1} alt="" />
                  </div>
                </td>
                <td style={{ padding: "10px" }}>
                  <div class="single_sidebar">
                    <img src={Add2} alt="" /> </div>
                </td>
                <td style={{ padding: "10px" }}>{fact.attributes.body}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan="3"
                style={{
                  textAlign: "center",
                  padding: "20px",
                  backgroundColor: "#ffdddd",
                }}
              >
                Loading dog facts...
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

Lifefacts.propTypes = {
  customFields: PropTypes.shape({
    factsLimit: PropTypes.string.tag({
      label: 'factsLimit',
      description: 'Specify number of facts to display',
    }),
  }),
};

export default Lifefacts;