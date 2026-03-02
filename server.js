require('dotenv').config();
const morgan = require('morgan');
const express = require('express');
const cors = require('cors');
const db = require("./db/index");


const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// API DOCUMENTATION ROOT ROUTE
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>SimpleCRUD API Documentation</title>
      <meta name="description" content="Documentation for the SimpleCRUD API endpoints.">
      <style>
        body { font-family: system-ui, -apple-system, sans-serif; line-height: 1.6; max-width: 800px; margin: 0 auto; padding: 2rem; color: #333; background: #f9fafb; }
        h1, h2, h3 { color: #111827; }
        code { background: #f1f5f9; padding: 0.2rem 0.4rem; border-radius: 4px; font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 0.9em; }
        pre { background: #f8fafc; padding: 1rem; border-radius: 6px; overflow-x: auto; border: 1px solid #e2e8f0; }
        .endpoint { background: #ffffff; border: 1px solid #e2e8f0; border-radius: 8px; padding: 1.5rem; margin-bottom: 1.5rem; box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05); }
        .method { display: inline-block; padding: 0.25rem 0.5rem; border-radius: 4px; font-weight: 600; font-size: 0.875rem; color: #ffffff; margin-right: 0.5rem; text-transform: uppercase; }
        .method.get { background: #3b82f6; }
        .method.post { background: #10b981; }
        .endpoint-header { display: flex; align-items: center; margin-bottom: 1rem; margin-top: 0; }
      </style>
    </head>
    <body>
      <main>
        <header>
          <h1>SimpleCRUD API Documentation</h1>
          <p>Welcome to the SimpleCRUD API. Below you will find the available endpoints and how to interact with them.</p>
        </header>

        <section aria-labelledby="endpoints-title">
          <h2 id="endpoints-title">Available Endpoints</h2>

          <article class="endpoint">
            <h3 class="endpoint-header"><span class="method get">GET</span> <code>/student</code></h3>
            <p>Retrieves a list of all student records from the database.</p>
            <h4>Example Response</h4>
            <pre><code>{
  "status": "success",
  "results": 1,
  "data": {
    "allemployee": [
      {
        "id": 1,
        "name": "John Doe",
        "regd": "Software Engineer",
        "dept": "75000"
      }
    ]
  }
}</code></pre>
          </article>

          <article class="endpoint">
            <h3 class="endpoint-header"><span class="method post">POST</span> <code>/student</code></h3>
            <p>Creates a new student record in the database.</p>
            <h4>Request Body</h4>
            <pre><code>{
  "name": "Jane Doe",
  "designation": "Product Manager",
  "salary": "90000"
}</code></pre>
          </article>
        </section>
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
const port = process.env.PORT || 4001;
app.listen(port, () => {
    console.log(`app is running on port ${port}`);
}); 