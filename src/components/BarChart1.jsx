import React from 'react'
import { Bar, BarChart, XAxis, YAxis } from 'recharts';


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


const margin = {
    top: 20,
    right: 30,
    left: 20,
    bottom: 25,
};

const formatAxisTick = (value) => {
    return `*{value}*`
}

const renderCustomBarLabel = ({ x, y, width, value }) => {
    return <text x={x + width / 2} y={y} fill="#666" textAnchor="middle" dy={-6}>{`value: ${value}`}</text>;
};


export default function BarChart1() {
    return (
        <div>
            <BarChart width={600} height={300} data={studentsMarks} margin={margin}>
                <XAxis
                    dataKey="name"
                    tickFormatter={formatAxisTick}
                    label={{ position: 'insideBottomRight', value: 'XAxis title', offset: -10 }}
                />
                <YAxis label={{ position: 'insideTopLeft', value: 'YAxis title', angle: -90, dy: 60 }} />
                <Bar dataKey="english" fill="#8884d8" label={renderCustomBarLabel} />
                {/* <RechartsDevtools /> */}
            </BarChart>
        </div>
    )
}
