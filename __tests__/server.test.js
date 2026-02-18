const request = require('supertest');
const app = require('../server');
const db = require('../db/index');

jest.mock('../db/index');

describe('POST /student', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('should create a new student successfully', async () => {
        const mockStudent = {
            id: 1,
            name: 'John Doe',
            regd: 'Developer',
            dept: 50000
        };

        db.query.mockResolvedValue({
            rows: [mockStudent]
        });

        const newStudent = {
            name: 'John Doe',
            designation: 'Developer',
            salary: 50000
        };

        const res = await request(app)
            .post('/student')
            .send(newStudent);

        expect(res.statusCode).toEqual(201);
        expect(res.body).toEqual({
            status: 'success',
            data: {
                employee: mockStudent
            }
        });

        // Verify that db.query was called with correct parameters
        // Note: The code maps designation -> regd and salary -> dept
        // This is based on the current implementation in server.js:
        // "INSERT INTO student (name, regd, dept) VALUES ($1, $2, $3) returning *"
        // where $1=name, $2=designation, $3=salary.
        expect(db.query).toHaveBeenCalledWith(
            "INSERT INTO student (name, regd, dept) VALUES ($1, $2, $3) returning *",
            [newStudent.name, newStudent.designation, newStudent.salary]
        );
    });

    it('should return 500 if database query fails', async () => {
        db.query.mockRejectedValue(new Error('Database error'));

        const newStudent = {
            name: 'Jane Doe',
            designation: 'Manager',
            salary: 80000
        };

        const res = await request(app)
            .post('/student')
            .send(newStudent);

        expect(res.statusCode).toEqual(500);
        expect(res.text).toEqual('Server Error');
    });
});
