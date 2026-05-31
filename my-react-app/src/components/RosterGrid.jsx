const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export default function RosterGrid({ employees, shifts = []})
{
    console.log("ROSTER GRID RECEIVED SHIFTS:", shifts);
    return (
        <div className="grid-container">
            <table>
                <thead>
                    <tr>
                        <th>Employee</th>
                        {DAYS.map(day => <th key={day}> {day} </th>)}   
                    </tr>
                </thead>

                <tbody>
                    {employees.map(emp => (
                        <tr key={emp.id}>
                            <td>{emp.name}</td>
                            {
                            DAYS.map(day => {
                                // If shifts is not an array, default it is empty
                                const safeShifts = Array.isArray(shifts) ? shifts : [];
                                const shift = safeShifts.find(s => s.employeeId === emp.id && s.day === day);
                                return <td key={day} className= {shift ?'conflict-check' : ''}>{shift ? `${shift.startTime}-${shift.endTime}` : '-'}</td> 
                            
                            })}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}