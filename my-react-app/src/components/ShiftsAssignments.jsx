import { useState } from "react";
import { getConsecutiveDays } from "../utils/shiftUtils";

export default function ShiftAssignment({ employees, shifts, setShifts }) {
    const [empId, setEmpId] = useState('');
    const [day, setDay] = useState('');
    const [start, setStart] = useState('');
    const [end, setEnd] = useState('');
    // 2026/06/01 0732
    const normalizeDay = (input) => {
        const dayMap = {
            'mon': 'Monday', 'monday': 'Monday',
            'tue': 'Tuesday', 'tues': 'Tuesday', 'tuesday': 'Tuesday',
            'wed': 'Wednesday', 'wednes': 'Wednesday', 'wednesday': 'Wednesday',
            'thu': 'Thursday', 'thur': 'Thursday', 'thurs': 'Thursday', 'thursday': 'Thursday',
            'fri': 'Friday', 'friday': 'Friday',
            'sat': 'Saturday', 'saturday': 'Saturday',
            'sun': 'Sunday', 'sunday': 'Sunday'
        };

        const cleanInput = input.trim().toLowerCase();
        return dayMap[cleanInput] || null; // Returns null if input is invalid
    };


    const addShift = (e) => {
        e.preventDefault();

        // 2026/06/01 07:33
        const standardizedDay = normalizeDay(day);
        if (!standardizedDay) {
            alert("Invalid day format. Please enter a valid day (e.g., Mon, Monday, Thu, Thur).");
            return;
        }

        // 1. Basic empty field validation
        if (!empId || !day || !start || !end) {
            alert("Please fill in all fields.");
            return;
        }
        // 2. Logic validation: Ensure Start Time is before End Time
        const [startH, startM] = start.split(':').map(Number);
        const [endH, endM] = end.split(':').map(Number); // Assuming end is endSeq or your var name
        
        const startTotal = startH * 60 + startM;
        const endTotal = endH * 60 + endM;

        if (startTotal >= endTotal) {
            alert("End time must be after start time.");
            return;
        }

        // 2026/06/01 07:02
        const tempShifts = [...shifts, { employeeId: empId, day: standardizedDay }];
        const consecutive = getConsecutiveDays(empId, tempShifts);
        if (consecutive > 5) {
            alert("Warning: This exceeds the 5-day consecutive limit!");
            return;
        }
        // 2026/06/01, 06:49
        // CONFLICT DETECTION LOGIC
        const isOverlapping = shifts.some(s => {
            // Check if same employee on same day
            if (s.employeeId !== empId || s.day.toLowerCase() !== standardizedDay.toLowerCase()) return false;
            
            // Time parsing
            const newStart = parseInt(start.replace(':', ''));
            const newEnd = parseInt(end.replace(':', ''));
            const existingStart = parseInt(s.start.replace(':', ''));
            const existingEnd = parseInt(s.end.replace(':', ''));

            // Overlap condition: new shift starts before existing ends 
            // AND new shift ends after existing starts
            return newStart < existingEnd && newEnd > existingStart;
        });

        if (isOverlapping) {
            alert("Warning: This shift overlaps with an existing assignment for this employee!");
            return; // Stop the function
        }

        setShifts(prev => [...prev, { id: Date.now().toString(), employeeId: empId, day: standardizedDay, start, end }]);
        // Clear inputs
        setDay(''); setStart(''); setEnd('');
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