const request = require('supertest');
const app = require('../server');
const db = require('../db/index');

// Mock the database
jest.mock('../db/index');

describe('POST /student', () => {
    beforeEach(() => {
        jest.resetAllMocks();
    });

    it('should create a new student with valid input', async () => {
        const mockStudent = {
            id: 1,
            name: 'John Doe',
            regd: 'Developer',
            dept: '50000'
        };

        // Mock successful DB response
        db.query.mockResolvedValue({
            rows: [mockStudent],
            rowCount: 1
        });

        const res = await request(app)
            .post('/student')
            .send({
                name: 'John Doe',
                designation: 'Developer',
                salary: '50000'
            });

        expect(res.statusCode).toBe(201);
        expect(res.body).toHaveProperty('status', 'success');
        expect(res.body.data.employee).toEqual(mockStudent);

        // Verify DB was called correctly
        expect(db.query).toHaveBeenCalledWith(
            expect.stringContaining('INSERT INTO student'),
            ['John Doe', 'Developer', '50000']
        );
    });

    it('should return 400 Bad Request when required fields are missing', async () => {
        const res = await request(app)
            .post('/student')
            .send({
                name: 'Jane Doe'
                // missing designation and salary
            });

        expect(res.statusCode).toBe(400);
    });
});
