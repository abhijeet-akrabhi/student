const request = require('supertest');
const app = require('./server');
const db = require('./db/index');

jest.mock('./db/index');

describe('Student API', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    describe('GET /student', () => {
        it('should return all students', async () => {
            const mockStudents = [
                { id: 1, name: 'John Doe', regd: '123', dept: 'CS' },
                { id: 2, name: 'Jane Doe', regd: '456', dept: 'IT' }
            ];
            db.query.mockResolvedValue({ rows: mockStudents });

            const res = await request(app).get('/student');

            expect(res.statusCode).toEqual(200);
            expect(res.body.status).toEqual('success');
            expect(res.body.results).toEqual(2);
            expect(res.body.data.allemployee).toEqual(mockStudents);
            expect(db.query).toHaveBeenCalledWith("SELECT * FROM student;");
        });

        it('should handle database errors', async () => {
            db.query.mockRejectedValue(new Error('Database error'));

            const res = await request(app).get('/student');

            expect(res.statusCode).toEqual(500);
            expect(res.body.status).toEqual('error');
            expect(res.body.message).toEqual('Internal Server Error');
        });
    });

    describe('POST /student', () => {
        it('should create a new student', async () => {
            const newStudent = { name: 'Alice', designation: 'Engineer', salary: 50000 };
            const insertedStudent = { id: 3, name: 'Alice', regd: 'Engineer', dept: 50000 };

            db.query.mockResolvedValue({ rows: [insertedStudent] });

            const res = await request(app)
                .post('/student')
                .send(newStudent);

            expect(res.statusCode).toEqual(201);
            expect(res.body.status).toEqual('success');
            expect(res.body.data.employee).toEqual(insertedStudent);
            expect(db.query).toHaveBeenCalledWith(
                "INSERT INTO student (name, regd, dept) VALUES ($1, $2, $3) returning *",
                [newStudent.name, newStudent.designation, newStudent.salary]
            );
        });

        it('should handle database errors', async () => {
            db.query.mockRejectedValue(new Error('Database error'));

            const res = await request(app)
                .post('/student')
                .send({ name: 'Bob', designation: 'Manager', salary: 60000 });

            expect(res.statusCode).toEqual(500);
            expect(res.body.status).toEqual('error');
            expect(res.body.message).toEqual('Internal Server Error');
        });
    });
});
