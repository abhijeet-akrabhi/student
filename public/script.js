document.addEventListener('DOMContentLoaded', () => {
    const studentForm = document.getElementById('studentForm');
    const studentList = document.getElementById('studentList');
    const submitBtnText = document.getElementById('submitBtnText');
    const submitBtn = studentForm.querySelector('button[type="submit"]');
    const statusMessage = document.getElementById('statusMessage');

    // Fetch and display students
    const fetchStudents = async () => {
        try {
            const response = await fetch('/student');
            const data = await response.json();

            if (data.status === 'success') {
                const students = data.data.allemployee;
                studentList.innerHTML = '';
                students.forEach(student => {
                    const row = document.createElement('tr');

                    const idCell = document.createElement('td');
                    idCell.textContent = student.id;
                    row.appendChild(idCell);

                    const nameCell = document.createElement('td');
                    nameCell.textContent = student.name;
                    row.appendChild(nameCell);

                    const regdCell = document.createElement('td');
                    regdCell.textContent = student.regd;
                    row.appendChild(regdCell);

                    const deptCell = document.createElement('td');
                    deptCell.textContent = student.dept;
                    row.appendChild(deptCell);

                    studentList.appendChild(row);
                });
            }
        } catch (error) {
            console.error('Error fetching students:', error);
            if (statusMessage) statusMessage.textContent = 'Error fetching students';
        }
    };

    // Add new student
    studentForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value;
        const regd = document.getElementById('regd').value;
        const dept = document.getElementById('dept').value;

        // Start loading state
        submitBtn.disabled = true;
        const originalText = submitBtnText.textContent;
        submitBtnText.textContent = 'Adding...';
        if (statusMessage) statusMessage.textContent = ''; // Clear previous message

        try {
            const response = await fetch('/student', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ name, regd, dept })
            });

            const data = await response.json();

            if (data.status === 'success') {
                studentForm.reset();
                fetchStudents();
                if (statusMessage) statusMessage.textContent = 'Student added successfully';
                // Focus the first input field
                document.getElementById('name').focus();
            } else {
                if (statusMessage) statusMessage.textContent = 'Failed to add student';
            }
        } catch (error) {
            console.error('Error adding student:', error);
            if (statusMessage) statusMessage.textContent = 'Error adding student';
        } finally {
            // End loading state
            submitBtn.disabled = false;
            submitBtnText.textContent = originalText;
        }
    });

    // Initial fetch
    fetchStudents();
});
