import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

interface Books {
    id: number;
    title: string;
    author: string;
    genre: string;
    availability: string;
}

const library: Books[] = [
    { id: 1, title: "Heartless", author: "Jonaxx", genre: "Romance", availability: "Available" },
    { id: 2, title: "Worthless", author: "Jonaxx", genre: "Romance", availability: "Available" },
    { id: 3, title: "Blown by the Wind", author: "Jonaxx", genre: "Romance", availability: "In Use" },
    { id: 4, title: "Sands of Time", author: "Jonaxx", genre: "Romance", availability: "Available" },
    { id: 5, title: "Island of Fire", author: "Jonaxx", genre: "Romance", availability: "Available" },
    { id: 6, title: "I Love You Since 1892", author: "Binibining Mia", genre: "Historical", availability: "Maintenance" },
    { id: 7, title: "Safe Skies Archer", author: "4reuminct", genre: "Romance", availability: "In Use" },
    { id: 8, title: "Taming The Waves", author: "Inksteady", genre: "Romance", availability: "Available" }
];

app.get("/api/library", (req, res) => {
    res.json(library);
});

app.get("/api/library/:id", (req, res) => {

    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ message: "Invalid ID" });
    }

    const book = library.find(r => r.id === id);

    if (!book) {
        return res.status(404).json({ message: "Book not found" });
    }

    res.json(book);
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});