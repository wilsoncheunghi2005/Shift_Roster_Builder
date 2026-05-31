// src/utils/shiftUtils.js
export const getConsecutiveDays = (empId, shifts) => {
    const dayMap = {
        'Monday': 1, 'Tuesday': 2, 'Wednesday': 3, 
        'Thursday': 4, 'Friday': 5, 'Saturday': 6, 'Sunday': 7
    };
    /*
    const workedDays = [...new Set(
        shifts
            .filter(s => s.employeeId === empId)
            .map(s => dayMap[s.day.charAt(0).toUpperCase() + s.day.slice(1).toLowerCase()])
    )].sort((a, b) => a - b);
    */
    // 2026/06/01 0741
    const workedDays = [...new Set(
    shifts
        .filter(s => s.employeeId === empId)
        .map(s => dayMap[s.day])
    )].sort((a, b) => a - b);

    if (workedDays.length === 0) return 0;

    let maxConsecutive = 1;
    let currentConsecutive = 1;

    for (let i = 0; i < workedDays.length - 1; i++) {
        if (workedDays[i + 1] === workedDays[i] + 1) {
            currentConsecutive++;
        } else {
            maxConsecutive = Math.max(maxConsecutive, currentConsecutive);
            currentConsecutive = 1;
        }
    }
    return Math.max(maxConsecutive, currentConsecutive);
};