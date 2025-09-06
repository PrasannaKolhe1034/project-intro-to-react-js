import React, { useState } from 'react';

const App = () => {
    const [customers] = useState([
        { id: 1, name: 'John Doe', email: 'john.doe@example.com', country: 'United States' },
        { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com', country: 'Canada' },
        { id: 3, name: 'Michael Chen', email: 'michael.chen@example.com', country: 'China' },
        { id: 4, name: 'Maria Garcia', email: 'maria.garcia@example.com', country: 'Spain' },
        { id: 5, name: 'Kenji Tanaka', email: 'kenji.tanaka@example.com', country: 'Japan' },
        { id: 6, name: 'Fatima Ahmed', email: 'fatima.ahmed@example.com', country: 'Egypt' },
        { id: 7, name: 'Pierre Dubois', email: 'pierre.dubois@example.com', country: 'France' },
        { id: 8, name: 'Anna Kournikova', email: 'anna.k@example.com', country: 'Russia' },
    ]);

    return (
        <div>
            <h1>Customer Roster</h1>
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Country</th>
                    </tr>
                </thead>
                <tbody>
                    {customers.map((customer) => (
                        <tr key={customer.id}>
                            <td>{customer.id}</td>
                            <td>{customer.name}</td>
                            <td>{customer.email}</td>
                            <td>{customer.country}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default App;
