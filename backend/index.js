// ✅ Corrected server.js
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import cors from 'cors';
import readline from 'readline';
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const app = express();
// server.js
app.use(cors({
    origin: '*',
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type']
}));
app.use(express.json());
const __dirname = path.dirname(fileURLToPath(import.meta.url));

const frontendPath = path.join(__dirname, "..", "instagram-shop", "dist");

// 1. API Routes (MUST BE FIRST)
app.get("/api/test", (req, res) => {
  console.log("Visited test");
  res.json({ message: "Backend is connected!" });
});
app.post('/api/login', (req, res) => {
    // 1. Log the body so you can see it
    console.log("\n--- NEW REQUEST RECEIVED ---");
    console.log("Body:", JSON.stringify(req.body, null, 2));

    // 2. Pause and ask YOU for the response message
    rl.question('What should the server respond with? ', (answer) => {
        console.log(`Sending response: ${answer}`);
        
        // 3. Send the response based on your manual input
        res.json({
            success: true,
            receivedData: req.body,
            serverMessage: answer // This is what you typed in the terminal
        });
    });
});

app.get("/api/products", (req, res) => {
  const products = [
    {
      id: 1,
      name: "Emerald Banarasi Saree",
      price: 120,
      category: "Saree",
      image:
        "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=500&q=60",
    },
    {
      id: 2,
      name: "Midnight Velvet Lehenga",
      price: 250,
      category: "Lehenga",
      image:
        "https://www.anantexports.in/products/copy-womens-designer-heavy-dynamic-velvet-bridal-wedding-lehenga-choli-2?srsltid=AfmBOooKj8LkjcngOPqpLKXYJlpEMI2lhtdCJArccAkNc5wHMzGU1zFP",
    },
    {
      id: 3,
      name: "Golden Zari Anarkali",
      price: 180,
      category: "Anarkali",
      image:
        "https://www.singhanias.in/cdn/shop/files/DSC_9714.jpg?v=1769262255&width=3000",
    },
    {
      id: 4,
      name: "Blush Pink Kurta",
      price: 65,
      category: "Kurta Set",
      image:
        "https://www.shauryasanadhya.com/cdn/shop/products/DSC3036_1800x1800.jpg?v=1745482318",
    },
    {
      id: 5,
      name: "Ruby Red Bridal Couture",
      price: 350,
      category: "Lehenga",
      image:
        "https://empress-clothing.com/cdn/shop/files/NF2123M.jpg?v=1734086530&width=1080",
    },
    {
      id: 6,
      name: "Turquoise Mirror Suit",
      price: 95,
      category: "Salwar Kameez",
      image:
        "https://images.pexels.com/photos/7001077/pexels-photo-7001077.jpeg?auto=compress&cs=tinysrgb&w=500",
    },
    {
      id: 7,
      name: "Saffron Organza Saree",
      price: 110,
      category: "Saree",
      image:
        "https://www.picchika.in/cdn/shop/products/153549833_124202259631270_7917189189439114450_n.jpg?v=1642356966&width=823",
    },
    {
      id: 8,
      name: "Floral Sharara Set",
      price: 130,
      category: "Sharara",
      image:
        "https://static3.azafashions.com/tr:w-450/uploads/product_gallery/1765969556048_1.jpg",
    },
    {
      id: 9,
      name: "Jet Black Fusion Gown",
      price: 160,
      category: "Fusion",
      image:
        "https://static3.azafashions.com/tr:w-450/uploads/product_gallery/1734690218878_weshopTask26652517.jpg",
    },
    {
      id: 10,
      name: "Mustard Silk Patiala",
      price: 85,
      category: "Salwar Kameez",
      image:
        "https://www.shoplibas.com/products/mustard-embroidered-silk-blend-straight-suit-with-dupatta-27676?srsltid=AfmBOoqPBPE9I5R8BQqGVM8QH9nsdlHUcwA6zByFs0y3eMSdoP7FJbay",
    },
  ];
  res.json(products);
});

// 2. Serve Static Files
app.use(express.static(frontendPath));

// 3. Catch-all for React Router (Standard Wildcard)
app.get("*all", (req, res) => {
  res.sendFile(path.join(frontendPath, "index.html"));
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Serving frontend from: ${frontendPath}`);
});
