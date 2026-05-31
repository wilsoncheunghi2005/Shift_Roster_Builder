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

  return (
    <div className = "app-container">
      
      <header>
        <h1> Roster Management System </h1>
      </header>

      <main className= 'dashboard-layout'>
        
          <div className='main-content'>
          
              <RosterGrid employees = {employees} shifts = {shifts} />
        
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
