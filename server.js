require('dotenv').config();
const morgan = require('morgan');
const express = require('express');
const cors = require('cors');
const db = require("./db/index");


const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// API DOCUMENTATION LANDING PAGE
app.get('/', (req, res) => {
    res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>SimpleCRUD API Documentation</title>
        <style>
            :root {
                --primary: #2563eb;
                --bg: #f8fafc;
                --surface: #ffffff;
                --text: #334155;
                --border: #e2e8f0;
            }
            body {
                font-family: system-ui, -apple-system, sans-serif;
                line-height: 1.6;
                color: var(--text);
                background: var(--bg);
                max-width: 800px;
                margin: 0 auto;
                padding: 2rem;
            }
            header { text-align: center; margin-bottom: 3rem; }
            h1 { color: #0f172a; margin-bottom: 0.5rem; }
            .card {
                background: var(--surface);
                border: 1px solid var(--border);
                border-radius: 8px;
                padding: 1.5rem;
                margin-bottom: 1.5rem;
                box-shadow: 0 1px 3px rgba(0,0,0,0.05);
            }
            .method {
                display: inline-block;
                padding: 0.25rem 0.75rem;
                border-radius: 9999px;
                font-size: 0.875rem;
                font-weight: 600;
                margin-right: 0.75rem;
            }
            .get { background: #dbeafe; color: #1e40af; }
            .post { background: #dcfce7; color: #166534; }
            code {
                background: #f1f5f9;
                padding: 0.2rem 0.4rem;
                border-radius: 4px;
                font-family: monospace;
                font-size: 0.9em;
            }
            pre {
                background: #1e293b;
                color: #e2e8f0;
                padding: 1rem;
                border-radius: 6px;
                overflow-x: auto;
            }
        </style>
    </head>
    <body>
        <header>
            <h1>🎨 SimpleCRUD API</h1>
            <p>Interactive documentation for the Student Management API</p>
        </header>

        <main>
            <div class="card">
                <h2><span class="method get">GET</span>/student</h2>
                <p>Retrieve a list of all registered students.</p>
            </div>

            <div class="card">
                <h2><span class="method post">POST</span>/student</h2>
                <p>Register a new student. Requires JSON body:</p>
                <pre>
{
  "name": "Jane Doe",
  "designation": "Developer",
  "salary": 60000
}</pre>
            </div>
        </main>
    </body>
    </html>
    `);
});

// INSERT A NEW EMPLOYEE DATA
app.post('/student', async (req, res) => {
    console.log(req.body);
    try {
        const { name, designation, salary } = req.body;
        const results = await db.query(
            "INSERT INTO student (name, regd, dept) VALUES ($1, $2, $3) returning *",
            [name, designation, salary]
        );
        console.log(results);
        res.status(201).json({
            status: "success",
            data: {
                employee: results.rows[0],
            },
        });
    } catch (err) {
        console.log(err);
    }
});

// GET ALL EMPLOYEE DATA
app.get('/student', async (req, res) => {
    try {
        const employeedata = await db.query(
            "SELECT * FROM student;"
        );
        res.status(200).json({
            status: "success",
            results: employeedata.rows.length,
            data: {
                allemployee: employeedata.rows,
            },
        });
    } catch (err) {
        console.log(err);
    } 
});



// // TEST CASE - 3 EMPLOYEE CAN UPDATE THEIR DETAILS, AND VIEW THEIR UPDATED DETAILS
// app.put("/employeeUpd/:id", async (req, res) => {
//     console.log(req.body);
//     try {
//         const results = await db.query(
//             "UPDATE employee SET name = $1, designation = $2, salary = $3 where id = $4 returning *",
//             [req.body.name, req.body.designation, req.body.salary, req.params.id]
//         );
  
//       res.status(200).json({
//         status: "success",
//         data: {
//           employee: results.rows[0],
//         },
//       });
//     } catch (err) {
//       console.log(err);
//     }
//     console.log(req.params.id);
//     console.log(req.body);
//   });


  // // GET A SINGLE EMPLOYEE
  // app.get("/employeeDetails/:id", async (req, res) => {
  //   console.log(req.params.id);
  
  //   try {
  //     const employee = await db.query(
  //       "SELECT * FROM employee WHERE id = $1",
  //       [req.params.id]
  //     );
  
  //     res.status(200).json({
  //       status: "success",
  //       data: {
  //         employee: employee.rows[0]
          
  //       },
  //     });
  //   } catch (err) {
  //     console.log(err);
  //   }
  // });




// run express server
if (require.main === module) {
    const port = process.env.PORT || 4001;
    app.listen(port, () => {
        console.log(`app is running on port ${port}`);
    });
}

module.exports = app;