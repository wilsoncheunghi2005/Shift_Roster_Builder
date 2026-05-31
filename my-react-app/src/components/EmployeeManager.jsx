import { useState } from "react";

export default function EmployeeManager({ employees, setEmployees, setShifts})
{
    // 2026/05/30 20:52 -> WAS JUST SETTING UP USESTATE
    /*
    const [name, setName] = useState('');
    const [roles, setRoles] = useState('');
    const [day, setDAY] = useState('');
    const [startTime, setStartTime] = useState('');
    const [endTime, setEndTime] = useState('');
    */

    const [form, setForm] = useState({name: '', roles: '', day: '', start: '', end: ''});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({...prev, [name]: value}));
    };

    const addEmployee = (e) => {
        e.preventDefault();
        if (!form.name.trim()) return;
        // 1. Create the employee
        const newEmp = {
            id: Date.now().toString(),
            name: form.name.trim(),
            roles: form.roles.split(',').map(r => r.trim()).filter(r => r !== ''),
            // schedule: { day: form.day, start: form.start, end: form.end }
        };
        // Update employees
        setEmployees(prev => [...prev, newEmp]); 

        // Update shifts
        if (form.day && form.start && form.end)
        {
            const newShift = {
                id: Date.now().toString(),
                employeeId: newEmp.id,
                day: form.day,
                startTime: form.start,
                endTime: form.end
            };
            // 2026/05/31 2205: func update pattern to append new shift
            setShifts(prevShifts => [...prevShifts, newShift]);
        }
        // 3. Reset form
        setForm({ name: '', roles: '', day: '', start: '', end: ''});
    };

    return (
        <div className = "EmployeeManager">
            <h3>Manage Employees</h3>
            <form onSubmit = {addEmployee}>
                {/*2026/05/30 21:14 -> i used this method*/}
                {/*<input name="name"  placeholder="Name"       value={form.name}       onChange={(e) => setName(e.target.value)} />*/}
                <input name="name"  placeholder="Name"       value={form.name}      onChange={handleChange} />
                <input name="roles" placeholder="Roles"      value={form.roles}     onChange={handleChange} />
                <input name="day"   placeholder="Day"        value={form.day}       onChange={handleChange} />
                <input name="start" placeholder="Start Time" value={form.start}     onChange={handleChange} />
                <input name="end"   placeholder="End Time"   value={form.end}       onChange={handleChange} />

                <button type="submit">Add</button>
            </form>
            
            <ul>
                {employees.map(emp => 
                (
                    <li key={emp.id}> 
                        {emp.name}
                        {emp.schedule?.day ? ` - ${emp.schedule.day} (${emp.schedule.start} to ${emp.schedule.end})` : '' }
                        <button onClick={() => setEmployees(employees.filter(e => e.id !== emp.id))}>X</button> 
                    </li>
                ))
                }
            </ul>
        </div>
    );
}