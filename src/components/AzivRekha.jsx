import React from 'react'
import { CartesianGrid, Line, LineChart, Tooltip, XAxis, YAxis } from 'recharts';
const studentsMarks = [
    { id: 1, name: "Rahim", bangla: 78, english: 82, math: 90, science: 85, ict: 88 },
    { id: 2, name: "Karim", bangla: 65, english: 70, math: 72, science: 68, ict: 75 },
    { id: 10, name: "Priya", bangla: 90, english: 93, math: 97, science: 92, ict: 95 },
    { id: 3, name: "Ayesha", bangla: 88, english: 91, math: 95, science: 89, ict: 93 },
    { id: 6, name: "Mim", bangla: 92, english: 89, math: 94, science: 90, ict: 96 },
    { id: 4, name: "Nusrat", bangla: 74, english: 76, math: 80, science: 79, ict: 77 },
    { id: 9, name: "Imran", bangla: 55, english: 60, math: 63, science: 58, ict: 61 },
    { id: 5, name: "Hasan", bangla: 60, english: 64, math: 58, science: 62, ict: 66 },
    { id: 7, name: "Sabbir", bangla: 71, english: 73, math: 69, science: 75, ict: 70 },
    { id: 8, name: "Tania", bangla: 83, english: 85, math: 88, science: 84, ict: 87 },
];

export default function AzivRekha() {
    return (
        <div>
            <LineChart style={{ width: '100%', aspectRatio: 1.618, maxWidth: 1200 }} margin={{ top: 100, left: 100, bottom: 30, right: 10 }} responsive data={studentsMarks}>
                <CartesianGrid stroke="#aaa" strokeDasharray="5 5" />
                <Line type="monotone" stroke="purple" strokeWidth={2} dataKey={"bangla"}></Line>
                <Line dataKey={"english"}></Line>
                <Line dataKey={"math"}></Line>
                <Line dataKey={"science"}></Line>
                <Line dataKey={""}></Line>
                <XAxis dataKey={"name"}></XAxis>
                <YAxis></YAxis>
                <Tooltip></Tooltip>
            </LineChart>
        </div>
    )
}
