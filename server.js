const express = require('express');
const app = express();
const PORT = 3000;

// อนุญาตให้รับข้อมูลแบบ JSON
app.use(express.json());

// ข้อมูลจำลอง (Mock Data) อ้างอิงจาก AUCC Conference Topics
let topics = [
    { id: 1, code: "CS", nameTh: "วิทยาการคอมพิวเตอร์", nameEn: "Computer Science" },
    { id: 2, code: "SE", nameTh: "วิศวกรรมซอฟต์แวร์", nameEn: "Software Engineering" },
    { id: 3, code: "AI", nameTh: "ปัญญาประดิษฐ์", nameEn: "Artificial Intelligence" },
    { id: 4, code: "IT", nameTh: "เทคโนโลยีสารสนเทศ", nameEn: "Information Technology" }
];

// 1. GET ALL - ดึงข้อมูลทั้งหมด
app.get('/api/topics', (req, res) => {
    res.status(200).json({ success: true, data: topics });
});

// 2. GET BY ID - ดึงข้อมูลทีละรายการ
app.get('/api/topics/:id', (req, res) => {
    const topic = topics.find(t => t.id === parseInt(req.params.id));
    if (!topic) return res.status(404).json({ message: "ไม่พบข้อมูล" });
    res.status(200).json({ success: true, data: topic });
});

// 3. POST - เพิ่มข้อมูลใหม่
app.post('/api/topics', (req, res) => {
    const newTopic = {
        id: topics.length + 1,
        code: req.body.code,
        nameTh: req.body.nameTh,
        nameEn: req.body.nameEn
    };
    topics.push(newTopic);
    res.status(201).json({ success: true, data: newTopic });
});

// 4. PUT - แก้ไขข้อมูล
app.put('/api/topics/:id', (req, res) => {
    const index = topics.findIndex(t => t.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).json({ message: "ไม่พบข้อมูลที่ต้องการแก้ไข" });

    topics[index] = { ...topics[index], ...req.body };
    res.status(200).json({ success: true, data: topics[index] });
});

// 5. DELETE - ลบข้อมูล
app.delete('/api/topics/:id', (req, res) => {
    const index = topics.findIndex(t => t.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).json({ message: "ไม่พบข้อมูลที่ต้องการลบ" });

    topics.splice(index, 1);
    res.status(200).json({ success: true, message: "ลบข้อมูลสำเร็จ" });
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});