const express = require("express");
const multer = require("multer");
const cors = require("cors");
const fs = require("fs");
const natural = require("natural");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const upload = multer({ dest: "uploads/" });

// Cosine Similarity Function
function cosineSimilarity(text1, text2) {
    const tfidf = new natural.TfIdf();

    tfidf.addDocument(text1);
    tfidf.addDocument(text2);

    let vector1 = [];
    let vector2 = [];

    tfidf.listTerms(0).forEach(item => {
        vector1.push(item.tfidf);
    });

    tfidf.listTerms(1).forEach(item => {
        vector2.push(item.tfidf);
    });

    let dot = 0, mag1 = 0, mag2 = 0;

    for (let i = 0; i < vector1.length; i++) {
        dot += vector1[i] * (vector2[i] || 0);
        mag1 += vector1[i] * vector1[i];
        mag2 += (vector2[i] || 0) * (vector2[i] || 0);
    }

    return dot / (Math.sqrt(mag1) * Math.sqrt(mag2));
}

// API
app.post("/upload", upload.single("resume"), (req, res) => {
    const jobDesc = req.body.jobDesc;
    const filePath = req.file.path;

    const resumeText = fs.readFileSync(filePath, "utf-8");

    const score = cosineSimilarity(resumeText, jobDesc);

    res.json({
        score: score.toFixed(2)
    });
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});