import React, { useState, useEffect } from 'react';
import axios from 'axios';

function EmployeesPage() {
    const [employees, setEmployees] = useState([]);
    const [newEmployee, setNewEmployee] = useState('');

    const fetchEmployees = async () => {
        try {
            const res = await axios.get('/api/employees');
            setEmployees(res.data);
        } catch (e) {}
    };

    useEffect(() => {
        fetchEmployees();
    }, []);

    const handleAdd = async () => {
        if (!newEmployee) return;
        await axios.post('/api/employees', { name: newEmployee });
        setNewEmployee('');
        fetchEmployees();
    };

    return (
        <div>
            <h2>Employees</h2>
            <ul>
                {employees.map(emp => <li key={emp.id}>{emp.name}</li>)}
            </ul>
            <input
                type="text"
                placeholder="New Employee Name"
                value={newEmployee}
                onChange={e => setNewEmployee(e.target.value)}
            />
            <button onClick={handleAdd}>Add Employee</button>
        </div>
    );
}

export default EmployeesPage;