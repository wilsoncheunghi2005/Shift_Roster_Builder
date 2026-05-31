import { useState } from "react";

export default function EmployeeManager({ employees, setEmployees})
{
    // 2026/05/30 20:52 -> WAS JUST SETTING UP USESTATE
    /*
    const [name, setName] = useState('');
    const [roles, setRoles] = useState('');
    const [day, setDAY] = useState('');
    const [startTime, setStartTime] = useState('');
    const [endTime, setEndTime] = useState('');
    */

    const [name, setName] = useState('');
    const [roles, setRoles] = useState('');
    // 2026/06/01 0634
    const [error, setError] = useState('');

    // const [form, setForm] = useState({name: '', roles: '', day: '', start: '', end: ''});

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
        /*const newEmp = {
            id: Date.now().toString(),
            name: form.name.trim(),
            roles: form.roles.split(',').map(r => r.trim()).filter(r => r !== ''),
            // schedule: { day: form.day, start: form.start, end: form.end }
        };*/
        // Update employees
        /*setEmployees(prev => [...prev, newEmp]); */

        // Update shifts
        /*if (form.day && form.start && form.end)
        {
            const newShift = {
                id: Date.now().toString(),
                employeeId: newEmp.id,
            // 2026/05/31 22:52 -> edited day, startTime, endTime
            // .trim() removes spaces at start/end
            // .charAt(0).toUpperCase() + .slice(1).toLowerCase() ensures "monday" becomes "Monday"
                day: form.day.trim().charAt(0).toUpperCase() + form.day.trim().slice(1).toLowerCase(),
            // Remove any non-numeric or non-colon symbols from time if necessary
                startTime: form.start.trim().replace(/[^0-9:]/g, ''),
                endTime: form.end.trim().replace(/[^0-9:]/g, '')
            };
            // 2026/05/31 2205: func update pattern to append new shift
            setShifts(prevShifts => [...prevShifts, newShift]);
        }
        // 3. Reset form
        setForm({ name: '', roles: '', day: '', start: '', end: ''});*/
    };

    return (
        <div className = "EmployeeManager">
            <h3>Manage Employees</h3>
            <form onSubmit = {addEmployee}>
                {/*2026/05/30 21:14 -> i used this method*/}
                {/*<input name="name"  placeholder="Name"       value={form.name}       onChange={(e) => setName(e.target.value)} />*/}
                <input name="name"  placeholder="Name"       value={name}      onChange={(e) => {setName(e.target.value); setError('');     }} /> {/*edited*/}
                <input name="roles" placeholder="Roles"      value={roles}     onChange={(e) => setRoles(e.target.value)} /> {/*edited*/}
                {/*2025/05/31 23:16 -> */}
                {/*<input name="day"   placeholder="Day"        value={form.day}       onChange={handleChange} />
                <input name="start" placeholder="Start Time" value={form.start}     onChange={handleChange} />
                <input name="end"   placeholder="End Time"   value={form.end}       onChange={handleChange} />*/}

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