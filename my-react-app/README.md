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

II. EmployeeManager.jsx
    {/*2026/05/30 21:14 -> i used this method*/}
    {/*<input name="name"  placeholder="Name"       value={form.name}       onChange={(e) => setName(e.target.value)} />*/}


III. EmployeeManager.jsx and RosterGrid.jsx (2025/05/31 15:36)
- I asked AI how to pass the data from EmployeeManager.jsx to RosterGrid.jsx


IV. I re-read the requirement (2026/05/31, 23:09)
    The better approach would be:
        For bullet pt 1, there is a enter bar for name, and the assigned role
        For bullet pt 2, there is a enter bar for day, start time, end time