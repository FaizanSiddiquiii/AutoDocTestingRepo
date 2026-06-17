import { NextApiRequest, NextApiResponse } from 'next';
import { Pool } from 'pg';
import fs from 'fs';
import path from 'path';

// 🚨 VULN 1: Hardcoded Cloud Provider Secret
const AWS_ACCESS_KEY = "AKIAIOSFODNN7EXAMPLE_DO_NOT_COMMIT";
const STRIPE_SECRET = "sk_live_51MabcDeFghiJKlmNoPqR";

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { method, query, body } = req;

  if (method === 'GET') {
    // 🚨 VULN 2: SQL Injection (Unsanitized user input directly in query)
    // 🚨 VULN 3: IDOR (No check to see if the logged-in user owns this ID)
    const userId = query.id;
    const dbQuery = `SELECT * FROM users WHERE id = ${userId} AND status = 'active'`;
    
    try {
      const result = await pool.query(dbQuery);
      
      // 🚨 VULN 4: Cross-Site Scripting (XSS) (Reflecting raw input into HTML)
      const htmlResponse = `
        <html>
          <body>
            <h1>Profile loaded for user: ${query.name}</h1>
            <p>Data: ${JSON.stringify(result.rows[0])}</p>
          </body>
        </html>
      `;
      
      res.setHeader('Content-Type', 'text/html');
      return res.status(200).send(htmlResponse);
    } catch (error) {
      return res.status(500).json({ error: "Database failure" });
    }
  }

  if (method === 'POST') {
    // 🚨 VULN 5: Path Traversal (Arbitrary file read based on user input)
    const requestedDoc = body.documentName;
    const filePath = path.join(__dirname, '../../uploads/', requestedDoc);
    
    try {
      const fileBuffer = fs.readFileSync(filePath);
      return res.status(200).send(fileBuffer);
    } catch (err) {
      return res.status(404).json({ error: "File not found" });
    }
  }
}
