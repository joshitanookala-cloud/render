const express = require('express'); 
const cors = require('cors'); 
const app = express(); 
 
app.use(cors()); 
app.use(express.json()); 
 
const FAKE_MARKERS = [
  'shocking',
  'unbelievable',
  'secret',
  'exposed',
  'miracle'
];
 
app.post('/api/analyze', (req, res) => { 
    const text = req.body.text.toLowerCase(); 
    let fakeScore = 0; 
    // 1. Check for Clickbait Keywords 
    FAKE_MARKERS.forEach(word => { 
        if (text.includes(word)) fakeScore += 2; 
    }); 
 
    // 2. Check for Excessive Punctuation (Common in Fake News) 
    if (text.includes('!!!') || text.includes('???')) fakeScore += 3; 
 
    // 3. Check for ALL CAPS (Sensationalism) 
    if (req.body.text === req.body.text.toUpperCase() && text.length > 10) 
fakeScore += 3; 
 
    const result = (fakeScore >= 4) ? 'Likely Fake / Sensational' : 'Likely Credible'; 
    const riskLevel = (fakeScore / 10) * 100; 
 
    res.json({ result, risk: Math.min(riskLevel, 100) + "%" }); 
}); 
 
app.listen(5000, () => console.log("News Backend on port 5000"));