import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { QrReader } from 'react-qr-barcode-scanner';

const ToolScanPage = () => {
    const [scannedData, setScannedData] = useState('');
    const [employeeId, setEmployeeId] = useState('');
    const [condition, setCondition] = useState('');
    const [employees, setEmployees] = useState([]);
    const [message, setMessage] = useState('');

    // Fetch employees for the dropdown
    useEffect(() => {
        axios.get('/api/employees').then(res => setEmployees(res.data)).catch(()=>{});
    }, []);

    const handleScan = (data) => {
        if (data) {
            // QrReader may return object with text or a string
            const text = typeof data === 'string' ? data : (data?.text || '');
            setScannedData(text);
        }
    };

    const handleError = (err) => {
        console.error(err);
    };

    const handleSubmit = async () => {
        try {
            await axios.post('/api/transactions/checkout', {
                tool_id: scannedData,
                employee_id: employeeId,
                checkout_condition: condition
            });
            setMessage('Tool checked out successfully!');
        } catch (error) {
            setMessage('Failed to check out tool.');
        }
    };

    return (
        <div>
            <h1>Tool Scan Page</h1>
            <QrReader
                onResult={(result, error) => {
                    if (!!result) handleScan(result?.text || result);
                    if (!!error) handleError(error);
                }}
                style={{ width: '100%' }}
            />
            <div>
                <p>Scanned Tool ID: {scannedData}</p>
                <select value={employeeId} onChange={e => setEmployeeId(e.target.value)}>
                    <option value="">Select Employee</option>
                    {employees.map(emp => (
                        <option key={emp.id} value={emp.id}>{emp.name}</option>
                    ))}
                </select>
                <input
                    type="text"
                    placeholder="Tool Condition"
                    value={condition}
                    onChange={e => setCondition(e.target.value)}
                />
                <button disabled={!scannedData || !employeeId} onClick={handleSubmit}>Check Out Tool</button>
                {message && <p>{message}</p>}
            </div>
        </div>
    );
};

export default ToolScanPage;