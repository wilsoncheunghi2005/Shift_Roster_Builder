export default function SummaryPanel({ employees, shifts})
{
    const calculateHours = (empId) => {
        return shifts
        .filter (s => s.employeeId === empId)
        .reduce((acc, s) => {
            const start = parseInt(s.startTime, 10);
            const end = parseInt(s.endTime, 10);

            if (isNaN(start) || isNaN(end)) return acc;
            return acc + (end - start);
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