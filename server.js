require('dotenv').config();
const morgan = require('morgan');
const express = require('express');
const cors = require('cors');
const db = require("./db/index");


const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// API DOCUMENTATION
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>SimpleCRUD API</title>
      <style>
        :root {
          --bg-color: #f8f9fa;
          --text-color: #212529;
          --card-bg: #ffffff;
          --accent-color: #0d6efd;
          --border-color: #dee2e6;
        }
        @media (prefers-color-scheme: dark) {
          :root {
            --bg-color: #212529;
            --text-color: #f8f9fa;
            --card-bg: #343a40;
            --accent-color: #6ea8fe;
            --border-color: #495057;
          }
        }
        body {
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
          background-color: var(--bg-color);
          color: var(--text-color);
          line-height: 1.6;
          margin: 0;
          padding: 2rem;
        }
        .container {
          max-width: 800px;
          margin: 0 auto;
        }
        h1 {
          color: var(--accent-color);
          margin-bottom: 0.5rem;
        }
        .card {
          background-color: var(--card-bg);
          border: 1px solid var(--border-color);
          border-radius: 8px;
          padding: 1.5rem;
          margin-bottom: 1.5rem;
          box-shadow: 0 2px 4px rgba(0,0,0,0.05);
        }
        code {
          background-color: rgba(0,0,0,0.1);
          padding: 0.2rem 0.4rem;
          border-radius: 4px;
          font-family: monospace;
          font-size: 0.9em;
        }
        @media (prefers-color-scheme: dark) {
          code {
            background-color: rgba(255,255,255,0.1);
          }
        }
        .endpoint {
          display: flex;
          align-items: center;
          margin-bottom: 0.5rem;
        }
        .method {
          font-weight: bold;
          padding: 0.25rem 0.5rem;
          border-radius: 4px;
          margin-right: 0.5rem;
          font-size: 0.8em;
          text-transform: uppercase;
        }
        .get { background-color: #198754; color: white; }
        .post { background-color: #ffc107; color: black; }
        pre {
          background-color: rgba(0,0,0,0.05);
          padding: 1rem;
          border-radius: 4px;
          overflow-x: auto;
        }
        @media (prefers-color-scheme: dark) {
          pre {
            background-color: rgba(255,255,255,0.05);
          }
        }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>SimpleCRUD API</h1>
        <p>Welcome to the SimpleCRUD API. Below are the available endpoints.</p>

        <div class="card">
          <div class="endpoint">
            <span class="method get">GET</span>
            <code>/student</code>
          </div>
          <p>Retrieve a list of all students.</p>
          <p><strong>Response:</strong></p>
          <pre>{
  "status": "success",
  "results": 2,
  "data": {
    "allemployee": [...]
  }
}</pre>
        </div>

        <div class="card">
          <div class="endpoint">
            <span class="method post">POST</span>
            <code>/student</code>
          </div>
          <p>Add a new student.</p>
          <p><strong>Body:</strong></p>
          <pre>{
  "name": "John Doe",
  "designation": 123,
  "salary": "CS"
}</pre>
          <p><em>Note: 'designation' maps to 'regd' and 'salary' maps to 'dept' in the database due to legacy schema.</em></p>
        </div>
      </div>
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
        res.status(500).json({
            status: "error",
            message: "Internal Server Error"
        });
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
        res.status(500).json({
            status: "error",
            message: "Internal Server Error"
        });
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
const port = process.env.PORT || 4001;
if (require.main === module) {
    app.listen(port, () => {
        console.log(`app is running on port ${port}`);
    });
}

module.exports = app;