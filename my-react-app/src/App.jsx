import { useState } from 'react'
import EmployeeManager from './components/EmployeeManager';
import RosterGrid from './components/RosterGrid';
import SummaryPanel from './components/SummaryPanel'
import ShiftAssignment from './components/ShiftsAssignments';
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
import './App.css'

function App() {
  // Console log
  

  const [count, setCount] = useState();
  
  const [employees, setEmployees] = useState([
    /*{ id: '1', name: 'Alex', roles: ['Cashier', 'Supervisior'] },
    { id: '2', name: 'Sam', roles: ['Cook']}*/
  ]);
  
  const [shifts, setShifts] = useState([
    /*{
      id: 's1',
      employeeId: '1',
      day: 'Monday',
      startTime: '09:00',
      endTime: '17:00'
    }*/
  ]);

  console.log("SHIFTS STATE:", shifts);
  // 2026/06/01 0748
  const exportToCSV = () => {
    const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

    // 1. Create Headers: Employee Name, then the 7 days
    const headers = ["Employee", ...DAYS];

    // 1. Generate a timestamp (e.g., "2026-06-01_07-58")
    const now = new Date();
    const timestamp = now.toISOString().replace(/T/, '_').replace(/:/g, '-').slice(0, 16);

    // 2. Map employees into rows
    const rows = employees.map(emp => {
        // For this employee, find their shifts for each day
        const dayColumns = DAYS.map(day => {
            const shiftsForDay = shifts.filter(s => 
                s.employeeId === emp.id && 
                s.day.toLowerCase() === day.toLowerCase()
            );
            
            // Format shifts as "09:00-17:00; 18:00-22:00" if multiple
            return shiftsForDay
                .map(s => `${s.start}-${s.end}`)
                .join("; "); 
        });

        return [emp.name, ...dayColumns];
    });

    // 3. Assemble CSV content
    const csvContent = [headers, ...rows].map(row => row.join(",")).join("\n");

    // 4. Trigger download
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${timestamp}_weekly_roster.csv`;
    a.click();

    // Cleanup
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className = "app-container">
      
      <header>
        <h1> Roster Management System </h1>
      </header>

      <main className= 'dashboard-layout'>
        
          <div className='main-content'>
          
              <RosterGrid employees = {employees} shifts = {shifts} />
              <button onClick={exportToCSV}>Download CSV</button>
              <button onClick={() => window.print()}>Print Roster</button>
        
          </div>

          <div className='SummaryPanel'>

              <SummaryPanel employees = {employees} shifts = {shifts} />
          
          </div>

          <div className='EmployeeManager'>

              <EmployeeManager employees = {employees} setEmployees = {setEmployees} /*setShifts={setShifts}*/ />
              <hr />

          {/* Assignment Component */}
          <ShiftAssignment 
            employees={employees} 
            shifts = {shifts}
            setShifts={setShifts} 
          />

          </div>

         

      </main>
    
    </div>
  );
}

export default App
