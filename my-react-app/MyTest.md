Shift Roster Builder

Technical Stack: React+Vite

I. EmployeeManager.jsx
    // 2026/05/30 20:52 -> WAS JUST SETTING UP USESTATE
    /*
    const [name, setName] = useState('');
    const [roles, setRoles] = useState('');
    const [day, setDAY] = useState('');
    const [startTime, setStartTime] = useState('');
    const [endTime, setEndTime] = useState('');
    */
    WHY I SKIP THIS: NON-SCALIABLE

II. EmployeeManager.jsx
    {/*2026/05/30 21:14 -> i used this method*/}
    // const [form, setForm] = useState({name: '', roles: '', day: '', start: '', end: ''});
    {/*<input name="name"  placeholder="Name"       value={form.name}       onChange={(e) => setName(e.target.value)} />*/}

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



    WHY I SKIP THIS: 
    - I TRIED GROUPING NAME ROLES DAY STARTTIME ENDTIME INTO App.jsx SINGLE SUBMIT
    - I misread the req

III. EmployeeManager.jsx and RosterGrid.jsx (2025/05/31 15:36)
    - I asked AI how to pass the data from EmployeeManager.jsx to RosterGrid.jsx


IV. I re-read the requirement (2026/05/31, 23:09)
    The better approach would be:
        For bullet pt 1, there is a enter bar for name, and the assigned role
        For bullet pt 2, there is a enter bar for day, start time, end time


        {/*2025/05/31 23:16 -> */}
                {/*<input name="day"   placeholder="Day"        value={form.day}       onChange={handleChange} />
                <input name="start" placeholder="Start Time" value={form.start}     onChange={handleChange} />
                <input name="end"   placeholder="End Time"   value={form.end}       onChange={handleChange} />*/}





    /*
    const workedDays = [...new Set(
        shifts
            .filter(s => s.employeeId === empId)
            .map(s => dayMap[s.day.charAt(0).toUpperCase() + s.day.slice(1).toLowerCase()])
    )].sort((a, b) => a - b);
    */
    // 2026/06/01 0741


RosterGrid.jsx
    // 2. Render all shifts found, or '-' if the array is empty
                                /*return <td key={day} className= {shift ?'conflict-check' : ''}>
                                    {shift ? `${shift.start}-${shift.end}` : '-'}
                                </td>*/ 