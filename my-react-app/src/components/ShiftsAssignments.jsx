import { useState } from "react";

export default function ShiftAssignment({ employees, setShifts }) {
    const [empId, setEmpId] = useState('');
    const [day, setDay] = useState('');
    const [start, setStart] = useState('');
    const [end, setEnd] = useState('');

    const addShift = (e) => {
        e.preventDefault();
        setShifts(prev => [...prev, { id: Date.now().toString(), employeeId: empId, day, start, end }]);
    };

    return (
        <form onSubmit={addShift}>
            <select onChange={(e) => setEmpId(e.target.value)}>
                <option value="">Select Employee</option>
                {employees.map(emp => <option key={emp.id} value={emp.id}>{emp.name}({emp.roles})</option>)}
            </select>
            <input placeholder="Day" value={day} onChange={(e) => setDay(e.target.value)} />
            <input type="time" value={start} onChange={(e) => setStart(e.target.value)} />
            <input type="time" value={end} onChange={(e) => setEnd(e.target.value)} />
            <button type="submit">Assign Shift</button>
        </form>
    );
}