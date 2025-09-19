// src/components/DemoControls.tsx

import React from 'react';

interface DemoControlsProps {
  onSimulateDataUpdate: () => void;
}

const DemoControls: React.FC<DemoControlsProps> = ({ onSimulateDataUpdate }) => {
  return (
    <div style={{ padding: '10px', borderBottom: '1px solid #ccc', backgroundColor: '#f5f5f5', textAlign: 'center' }}>
      <p style={{ margin: '0 0 10px 0', fontWeight: 'bold' }}>MVP Demo Controls</p>
      <button
        onClick={onSimulateDataUpdate}
        style={{ padding: '8px 16px', borderRadius: '4px', border: 'none', backgroundColor: '#28a745', color: 'white', cursor: 'pointer' }}
      >
        Simulate Data Update in Jira
      </button>
    </div>
  );
};

export default DemoControls;