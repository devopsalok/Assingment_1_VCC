const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || '0.0.0.0';

app.use(express.json());

// Addition endpoint
app.get('/add', (req, res) => {
    const { a,b } = req.query;

    // Validate inputs
    if (a === undefined || b === undefined) {
        return res.status(400).json({ error: "Please provide 'a' and 'b' as query parameters" });
    }

    const numA = Number(a);
    const numB = Number(b);

    if (isNaN(numA) || isNaN(numB)) {
        return res.status(400).json({ error: "Both 'a' and 'b' must be valid numbers" });
    }

    const result = numA + numB;

    res.json({
        service: process.env.INSTANCE_NAME || "Addition Service",
        a: numA,
        b: numB,
        result
    });
});

// Start service
app.listen(PORT, HOST, () => {
    console.log(`Addition service running on ${HOST}:${PORT}`);
});
