const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");


const app = express();
app.use(express.json());
app.use(cors());

// ----------------------------------------------------
// 1. DATABASE CONNECTION
// ----------------------------------------------------
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "$@M1", // <--- CHECK THIS!
  database: "blood_link_db",
});

db.connect((err) => {
  if (err) {
    console.error("❌ Error connecting to MySQL:", err);
    return;
  }
  console.log("✅ Connected to MySQL Database");
});

// ----------------------------------------------------
// 2. API ROUTES (Add them here!)
// ----------------------------------------------------

// ROUTE: REGISTER (With Duplicate Check)
app.post("/register", (req, res) => {
  const { name, email, password, phone, blood_group, division, district, upazila, last_donation, is_available } = req.body;

  const uid = "UID-" + Math.floor(100000 + Math.random() * 900000);

  const sql = `
    INSERT INTO users 
    (uid, name, email, password, phone, blood_group, division, district, upazila, last_donation, is_available) 
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const donationDate = last_donation === "" ? null : last_donation;

  db.query(sql, [uid, name, email, password, phone, blood_group, division, district, upazila, donationDate, is_available], (err, result) => {
    if (err) {
      console.error(err);
      // CHECK FOR DUPLICATES (Error Code 1062)
      if (err.code === 'ER_DUP_ENTRY') {
        // Check if the error message mentions 'email' or 'phone'
        if (err.sqlMessage.includes('email')) {
          return res.status(409).json({ error: "This Email is already registered. Please Login." });
        } else if (err.sqlMessage.includes('phone')) {
          return res.status(409).json({ error: "This Phone Number is already registered. Please Login." });
        } else {
          return res.status(409).json({ error: "Account already exists." });
        }
      }
      return res.status(500).json({ error: "Database error" });
    }
    res.json({ message: "Registration Successful!", uid: uid });
  });
});

// ROUTE: LOGIN
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  const sql = "SELECT * FROM users WHERE email = ? AND password = ?";
  
  db.query(sql, [email, password], (err, result) => {
    if (err) return res.status(500).json({ error: "Database error" });
    
    if (result.length > 0) {
      const user = result[0];
      res.json({ message: "Login Successful", user: user });
    } else {
      res.status(401).json({ error: "Invalid Email or Password" });
    }
  });
});


// 3. CREATE BLOOD REQUEST (Standard 24h Spam Check)
app.post("/create-request", (req, res) => {
  const { 
    user_id, patient_problem, blood_group_needed, 
    bags_needed, location_details, 
    division, district, upazila, contact_phone 
  } = req.body;

  // SPAM CHECK: Block if active request exists from last 24 hours
  const checkSql = `
    SELECT * FROM requests 
    WHERE user_id = ? 
    AND status = 'active' 
    AND created_at >= NOW() - INTERVAL 1 DAY
  `;
  
  db.query(checkSql, [user_id], (err, results) => {
    if (err) return res.status(500).json({ error: "Database error" });
    if (results.length > 0) {
      return res.status(400).json({ error: "⛔ You already have an active request! Wait 24h or remove it." });
    }

    const insertSql = `
      INSERT INTO requests 
      (user_id, patient_problem, blood_group_needed, bags_needed, location_details, division, district, upazila, contact_phone) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(insertSql, [user_id, patient_problem, blood_group_needed, bags_needed, location_details, division, district, upazila, contact_phone], (err, result) => {
      if (err) return res.status(500).json({ error: "Database error" });
      res.json({ message: "Request Posted Successfully!" });
    });
  });
});


// 4. UPDATE USER PROFILE
app.put("/update-profile", (req, res) => {
  const { id, division, district, upazila, last_donation, is_available } = req.body;

  const sql = `
    UPDATE users 
    SET division = ?, district = ?, upazila = ?, last_donation = ?, is_available = ? 
    WHERE id = ?
  `;

  // Handle empty date again
  const donationDate = last_donation === "" ? null : last_donation;

  db.query(sql, [division, district, upazila, donationDate, is_available, id], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Could not update profile" });
    }
    // Fetch the updated user to send back to frontend
    db.query("SELECT * FROM users WHERE id = ?", [id], (err, users) => {
       res.json({ message: "Profile Updated!", user: users[0] });
    });
  });
});

// 5. GET RELEVANT REQUESTS (Filter by District, Blood Group, AND Exclude Self)
app.get("/nearby-requests", (req, res) => {
  const { district, blood_group, user_id } = req.query; 

  const sql = `
    SELECT r.*, u.name as seeker_name,
    (SELECT COUNT(*) FROM responses res WHERE res.request_id = r.id AND res.donor_id = ?) as has_responded
    FROM requests r 
    JOIN users u ON r.user_id = u.id 
    WHERE r.district = ? 
      AND r.blood_group_needed = ? 
      AND r.status = 'active'
      AND r.user_id != ?  -- <--- NEW: Exclude the logged-in user
      AND r.created_at >= NOW() - INTERVAL 1 DAY  -- <--- NEW: Only last 24 hours
    ORDER BY r.created_at DESC
  `;

  // Note the order of params: [user_id (for has_responded), district, blood_group, user_id (for exclusion)]
  db.query(sql, [user_id, district, blood_group, user_id], (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Database error" });
    }
    res.json(results);
  });
});

// 6. RESPOND TO REQUEST
app.post("/respond", (req, res) => {
  const { request_id, donor_id } = req.body;

  // Check if already responded
  const checkSql = "SELECT * FROM responses WHERE request_id = ? AND donor_id = ?";
  db.query(checkSql, [request_id, donor_id], (err, results) => {
    if (results.length > 0) {
      return res.status(400).json({ error: "You have already responded to this request." });
    }

    // If not, insert response
    const insertSql = "INSERT INTO responses (request_id, donor_id) VALUES (?, ?)";
    db.query(insertSql, [request_id, donor_id], (err, result) => {
      if (err) return res.status(500).json({ error: "Failed to respond" });
      res.json({ message: "Response sent! The seeker will see your details." });
    });
  });
});

// 7. GET MY REQUESTS (With 30-Day Erasure & Privacy Buffer)
app.get("/my-requests", (req, res) => {
  const { user_id } = req.query;

  // 1. AUTO-ERASURE: Only last 30 days
  const requestSql = "SELECT * FROM requests WHERE user_id = ? AND created_at > NOW() - INTERVAL 30 DAY ORDER BY created_at DESC";
  
  db.query(requestSql, [user_id], (err, requests) => {
    if (err) return res.status(500).json({ error: "Database error" });

    const promises = requests.map((request) => {
      return new Promise((resolve, reject) => {
        const responseSql = `
          SELECT u.name, u.phone, u.blood_group, u.email 
          FROM responses res 
          JOIN users u ON res.donor_id = u.id 
          WHERE res.request_id = ?
        `;
        db.query(responseSql, [request.id], (err, volunteers) => {
          if (err) reject(err);

          // 2. PRIVACY BUFFER LOGIC
          const lifeSpanDays = request.urgency === 'Upcoming' ? 7 : 1;
          const createdTime = new Date(request.created_at).getTime();
          const expiryTime = createdTime + (lifeSpanDays * 24 * 60 * 60 * 1000);
          const lockTime = expiryTime + (24 * 60 * 60 * 1000); // Expiry + 24h Buffer
          
          const now = new Date().getTime();
          const isFound = request.status === 'found';
          const isTimeLocked = now > lockTime;

          if (isFound || isTimeLocked) {
            volunteers = volunteers.map(v => ({
              name: v.name,
              blood_group: v.blood_group,
              phone: null, // HIDDEN
              email: null  // HIDDEN
            }));
          }

          request.volunteers = volunteers;
          resolve(request);
        });
      });
    });

    Promise.all(promises)
      .then((results) => res.json(results))
      .catch((err) => res.status(500).json({ error: "Error fetching volunteers" }));
  });
});
// 8. MARK REQUEST AS FOUND
app.put("/mark-found", (req, res) => {
  const { id } = req.body;
  const sql = "UPDATE requests SET status = 'found' WHERE id = ?";
  
  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json({ error: "Database error" });
    res.json({ message: "Request closed!" });
  });
});

// ----------------------------------------------------
// 3. START SERVER
// ----------------------------------------------------
const PORT = 3001;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});