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

  const exportToCSV = () => {
    // 1. Define the headers
    const headers = ["Employee ID", "Day", "Start Time", "End Time"];
    
    // 2. Convert shifts into CSV rows
    const rows = shifts.map(s => [
        s.employeeId, 
        s.day, 
        s.start, 
        s.end
    ]);

    // 3. Combine headers and rows
    const csvContent = [
        headers.join(","),
        ...rows.map(row => row.join(","))
    ].join("\n");

    // 4. Create a Blob and trigger download
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('href', url);
    a.setAttribute('download', 'roster.csv');
    a.click();
  };

  return (
    <div className = "app-container">
      
      <header>
        <h1> Roster Management System </h1>
      </header>

      <main className= 'dashboard-layout'>
        
          <div className='main-content'>
          
              <RosterGrid employees = {employees} shifts = {shifts} />
              <button onClick={exportToCSV}>Export Roster to CSV</button>
        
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
