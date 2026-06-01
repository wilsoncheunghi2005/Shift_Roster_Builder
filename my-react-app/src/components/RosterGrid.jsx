const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export default function RosterGrid({ employees, shifts = []})
{
    // moved saveshifts position
    const safeShifts = Array.isArray(shifts) ? shifts : [];
    console.log("ROSTER GRID RECEIVED SHIFTS:", shifts);
    return (
        <div className="grid-container">
            <div className="table-responsive-wrapper">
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
                            <td>{emp.name}({emp.roles})</td>
                            {
                            DAYS.map(day => {
                                // If shifts is not an array, default it is empty
                                // .find() changed to filter due to get all matching shifts
                                const shiftsForDay = safeShifts.filter(s => { 
                                    // 2026/05/31 22:39 -> added console.log to debug
                                    // 2026/05/31 22:41 -> Updated s.day() checking condition
                                    const match = s.employeeId === emp.id && s.day.toLowerCase() === day.toLowerCase();
                                    if (match) console.log("MATCH FOUND!", s);
                                    return match;
                                } ) ;
                                // 2. Render all shifts found, or '-' if the array is empty
                                /*return <td key={day} className= {shift ?'conflict-check' : ''}>
                                    {shift ? `${shift.start}-${shift.end}` : '-'}
                                </td>*/ 
                                return (
                                    <td key={day} className={shiftsForDay.length > 0 ? 'conflict-check' : ''}>
                                        {shiftsForDay.length > 0 ? (
                                            <div className="shift-cell">
                                                {shiftsForDay.map((s, index) => (
                                                    <div key={index} className="shift-item">
                                                        {s.start}-{s.end}
                                                    </div>
                                                ))}
                                            </div>
                                        ) : '-'}
                                    </td>
                                );
                            })}
                        </tr>
                    ))}
                </tbody>
            </table>
            </div>
        </div>
    );
}