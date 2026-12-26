export default function SummaryPanel({ employees, shifts})
{
    const calculateHours = (empId) => {
        return shifts
        .filter (s => s && s.employeeId === empId)
        .reduce((acc, s) => {
            console.log("Checking shift:", s); // <--- ADD THIS
            if (!s.start || !s.end)
            {
                console.warn("Found a broken shift!", s); return acc;
            }
            // 2026/06/01 0552
            // Ensure we are using 'start' and 'end' as saved in ShiftAssignment
                // Use fallback '00:00' to prevent undefined errors
                const startStr = s.start || "00:00";
                const endStr = s.end || "00:00";

                // Safety: Only proceed if both are strings
                if (typeof startStr !== 'string' || typeof endStr !== 'string') return acc;

            // Split "HH:MM" into hours and minutes
                const [startH, startM] = startStr.split(':').map(Number);
                const [endH, endM] = endStr.split(':').map(Number);
                
                // Check for valid numbers (NaN check)
                if (isNaN(startH) || isNaN(endH)) return acc;

                const startTotal = (startH || 0) + (startM || 0) / 60;
                const endTotal = (endH || 0) + (endM || 0) / 60;

                return acc + (endTotal - startTotal);
        }, 0);
    };

    return (
        <div className="SummaryPanel">
            <h3>Summary Panel: Weekly Hours</h3>
            {employees.length === 0 ? (
                <p>No employees found.</p>
            ) : (
                employees.map(emp => (
                    <div key={emp.id}>
                        <strong>{emp.name}:</strong> {calculateHours(emp.id)} hrs
                    </div>
                ))
            )}
        </div>
    );
}