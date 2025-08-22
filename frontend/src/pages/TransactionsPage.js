import React, { useEffect, useState } from 'react';
import axios from 'axios';

function TransactionsPage() {
    const [transactions, setTransactions] = useState([]);

    useEffect(() => {
        axios.get('/api/transactions').then(res => setTransactions(res.data)).catch(()=>{});
    }, []);

    return (
        <div>
            <h2>Transaction History</h2>
            <table>
                <thead>
                    <tr>
                        <th>Tool</th>
                        <th>Employee</th>
                        <th>Checked Out</th>
                        <th>Checked In</th>
                        <th>Out Cond.</th>
                        <th>In Cond.</th>
                    </tr>
                </thead>
                <tbody>
                    {transactions.map(tx => (
                        <tr key={tx.id}>
                            <td>{tx.tool_name}</td>
                            <td>{tx.employee_name}</td>
                            <td>{tx.checkout_time}</td>
                            <td>{tx.checkin_time || '-'}</td>
                            <td>{tx.checkout_condition}</td>
                            <td>{tx.checkin_condition || '-'}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default TransactionsPage;