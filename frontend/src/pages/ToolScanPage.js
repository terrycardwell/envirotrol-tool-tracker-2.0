import React, { useState } from 'react';
import axios from 'axios';
import { QrReader } from 'react-qr-barcode-scanner';

const ToolScanPage = () => {
    const [scannedData, setScannedData] = useState('');
    const [employee, setEmployee] = useState('');
    const [condition, setCondition] = useState('');

    const handleScan = (data) => {
        if (data) {
            setScannedData(data);
        }
    };

    const handleError = (err) => {
        console.error(err);
    };

    const handleSubmit = async () => {
        try {
            const response = await axios.post('/api/tools/assign', {
                toolId: scannedData,
                employee,
                condition
            });
            alert('Tool assigned successfully!');
        } catch (error) {
            console.error('Error assigning tool:', error);
            alert('Failed to assign tool.');
        }
    };

    return (
        <div>
            <h1>Tool Scan Page</h1>
            <QrReader
                onScan={handleScan}
                onError={handleError}
                style={{ width: '100%' }}
            />
            <div>
                <p>Scanned Tool ID: {scannedData}</p>
                <input
                    type="text"
                    placeholder="Employee Name"
                    value={employee}
                    onChange={(e) => setEmployee(e.target.value)}
                />
                <input
                    type="text"
                    placeholder="Condition"
                    value={condition}
                    onChange={(e) => setCondition(e.target.value)}
                />
                <button onClick={handleSubmit}>Assign Tool</button>
            </div>
        </div>
    );
};

export default ToolScanPage;