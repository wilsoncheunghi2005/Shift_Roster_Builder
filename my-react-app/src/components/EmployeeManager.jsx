import { useState } from "react";

export default function EmployeeManager({ employees, setEmployees})
{

    const [name, setName] = useState('');
    const [roles, setRoles] = useState('');
    // 2026/06/01 0634
    const [error, setError] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({...prev, [name]: value}));
    };

    const addEmployee = (e) => {
        e.preventDefault();

        // 2. Check for duplicate
        const isDuplicate = employees.some(
            emp => emp.name.trim().toLowerCase() === name.trim().toLowerCase()
        );

        if (isDuplicate) {
            setError("Employee name already exists!");
            return; // Stop the function here
        }



        if (!name.trim()) return;
        // 1. Create the employee
        setError('');
        setEmployees(prev => [...prev, { id: Date.now().toString(), name, roles}]);
        setName(''); setRoles('');
        
    };

    return (
        <div className = "EmployeeManager">
            <h3>Manage Employees</h3>
            <form onSubmit = {addEmployee}>
                <input name="name"  placeholder="Name"       value={name}      onChange={(e) => {setName(e.target.value); setError('');     }} /> {/*edited*/}
                <input name="roles" placeholder="Roles"      value={roles}     onChange={(e) => setRoles(e.target.value)} /> {/*edited*/}


                <button type="submit">Add</button>
            </form>

                {/* 4. Display the warning label */}
                {error && <p style={{ color: 'red', fontWeight: 'bold' }}>{error}</p>}
            
            <ul>
                {employees.map(emp => 
                (
                    <li key={emp.id}> 
                        {emp.name}
                        ({emp.roles})
                        {/*emp.schedule?.day ? ` - ${emp.schedule.day} (${emp.schedule.start} to ${emp.schedule.end})` : '' */}
                        <button onClick={() => setEmployees(employees.filter(e => e.id !== emp.id))}>X</button> 

                    </li>
                ))
                }
            </ul>
        </div>
    );
}