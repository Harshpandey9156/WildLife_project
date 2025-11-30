import React, { useState, useEffect } from "react";
// 1. IMPORT THE DATA from your JSON file
import animalData from './../../AAA.json'; 

// --- Status Mapping & Helper Functions ---
const statusMap = {
  'critically-endangered': ['CR'],
  'endangered': ['EN'], 
  'vulnerable': ['VU'],
  'threatened': ['CR', 'EN', 'VU'], // Combines CR, EN, VU
  'least-concern': ['LC', 'NT', 'DD'], // Includes Near Threatened and Data Deficient for the "green" category
  'all': ['CR', 'EN', 'VU', 'LC', 'NT', 'DD'], // Show all recognized statuses
};

const getStatusColor = (status) => {
  switch (status) {
    case 'CR':
      return '#DC143C'; // Red for Critically Endangered
    case 'EN':
      return '#FF8C00'; // Orange for Endangered
    case 'VU':
      return '#FFD700'; // Yellow for Vulnerable
    case 'LC':
    case 'NT': 
    case 'DD': 
      return '#32CD32'; // Green for Least Concern and non-critical categories
    default:
      return '#A9A9A9'; // Dark Grey for unknown/default
  }
};

// --- React Component ---
function SaveWild() {
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [filteredAnimals, setFilteredAnimals] = useState(animalData); 

  const handleDropdownChange = (event) => {
    setSelectedStatus(event.target.value);
  };

  useEffect(() => {
    const allowedStatuses = statusMap[selectedStatus] || [];

    const newFilteredAnimals = animalData.filter(animal => 
      allowedStatuses.includes(animal.Status_IUCN)
    );

    setFilteredAnimals(newFilteredAnimals);
  }, [selectedStatus]); 

  return (
    <>
      {/* --- Dropdown Filter --- */}
      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', height: '10vh'}}>
        <select 
          name="myDropdown"  
          id="myDropdown" 
          onChange={handleDropdownChange} 
          value={selectedStatus} 
          style={{border: '1px solid black', backgroundColor: '#f0f0f0', padding: '10px', minWidth: '200px'}}
        >
          <option value="all">Show All Species</option>
          <option value="critically-endangered">Critically Endangered (Red)</option>
          <option value="endangered">Endangered (Orange)</option>
          <option value="vulnerable">Vulnerable (Yellow)</option>
          <option value="threatened">All Threatened (CR, EN, VU)</option>
          <option value="least-concern">Least Concern & Other (Green)</option>
        </select>
      </div>

      {/* --- Animal Cards Container --- */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: '20px',
        padding: '20px'
      }}>
        {filteredAnimals.length > 0 ? (
          filteredAnimals.map((animal) => (
            // Animal Box (Card) - Links to the Wikipedia page (Image_URL now holds the page link)
            <a 
              key={animal.ID} 
              href={animal.Image_URL} 
              target="_blank" 
              rel="noopener noreferrer"
              style={{ textDecoration: 'none' }} 
            >
              <div style={{
                width: '300px', 
                minHeight: '350px', 
                border: `2px solid ${getStatusColor(animal.Status_IUCN)}`,
                borderRadius: '10px',
                padding: '15px',
                boxShadow: '4px 4px 12px rgba(0, 0, 0, 0.15)',
                backgroundColor: 'white',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                cursor: 'pointer',
                overflow: 'hidden', 
                transition: 'transform 0.2s ease-in-out',
              }}>
                {/* Image Section - Using a placeholder for stable viewing */}
                <div style={{ flexShrink: 0, height: '150px', overflow: 'hidden', borderRadius: '5px' }}>
                  {/* IMPORTANT: You MUST replace this placeholder with a real image URL for your animal! 
                      I am using a generic placeholder to ensure the image box is visible and functional. */}
                  <img 
                    src="https://placehold.co/800x600/cccccc/000000?text=Animal+Image+Placeholder" 
                    alt={animal.Common_Name} 
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                  />
                </div>

                {/* Text Content Section */}
                <div style={{ flexGrow: 1, padding: '10px 0 0 0' }}>
                  <h3 style={{ margin: '0 0 5px 0', color: '#333', fontSize: '1.2em' }}>
                    {animal.Common_Name}
                  </h3>
                  <p style={{ margin: '0 0 10px 0', fontSize: '0.9em', fontStyle: 'italic', color: '#666' }}>
                    {animal.Scientific_Name}
                  </p>
                </div>

                {/* Status & Threat Section */}
                <div style={{ borderTop: '1px solid #eee', paddingTop: '10px', flexShrink: 0 }}>
                  <p style={{ margin: '5px 0' }}>
                    Status: <span style={{ 
                      fontWeight: 'bold', 
                      color: getStatusColor(animal.Status_IUCN),
                      marginLeft: '5px' 
                    }}>
                      {animal.Full_Status_Name} 
                    </span>
                  </p>
                  <p style={{ margin: '5px 0', fontSize: '0.9em' }}>
                    Threat: {animal.Primary_Threat}
                  </p>
                </div>
              </div>
            </a>
          ))
        ) : (
          <p style={{ color: '#888', textAlign: 'center', width: '100%', marginTop: '50px' }}>
            No species found for this selection.
          </p>
        )}
      </div>
    </>
  );
}

export default SaveWild;