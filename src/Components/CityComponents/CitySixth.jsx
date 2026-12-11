
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer
} from "recharts";

import "../../Styles/CityComponents/CitySixth.css";

const chartData = [
    { quarter: "Q1 2020", Amsterdam: 28, Centrum: 25, Diemen: 20, Noord: 22, Oost: 21, West: 24 },
    { quarter: "Q2 2020", Amsterdam: 27, Centrum: 24, Diemen: 19, Noord: 21, Oost: 20, West: 23 },
    { quarter: "Q3 2020", Amsterdam: 27, Centrum: 25, Diemen: 20, Noord: 20, Oost: 21, West: 23 },
    { quarter: "Q4 2020", Amsterdam: 28, Centrum: 24, Diemen: 22, Noord: 21, Oost: 20, West: 23 },
    { quarter: "Q1 2021", Amsterdam: 27, Centrum: 24, Diemen: 19, Noord: 20, Oost: 21, West: 22 },
    { quarter: "Q2 2021", Amsterdam: 27, Centrum: 25, Diemen: 20, Noord: 19, Oost: 20, West: 22 },
    { quarter: "Q3 2021", Amsterdam: 28, Centrum: 25, Diemen: 18, Noord: 20, Oost: 22, West: 23 },
    { quarter: "Q4 2021", Amsterdam: 33, Centrum: 30, Diemen: 16, Noord: 24, Oost: 20, West: 24 },
    { quarter: "Q1 2022", Amsterdam: 29, Centrum: 27, Diemen: 20, Noord: 22, Oost: 21, West: 25 },
    { quarter: "Q2 2022", Amsterdam: 30, Centrum: 28, Diemen: 19, Noord: 21, Oost: 22, West: 26 },
    { quarter: "Q3 2022", Amsterdam: 31, Centrum: 29, Diemen: 20, Noord: 22, Oost: 24, West: 29 },
    { quarter: "Q4 2022", Amsterdam: 31, Centrum: 32, Diemen: 19, Noord: 24, Oost: 21, West: 28 }
];

const lineColors = {
    Amsterdam: "#3985c5",
    Centrum: "#e0a52c",
    Diemen: "#83a94c",
    Noord: "#9b78b5",
    Oost: "#d66b6b",
    West: "#d2b23f"
};

const CitySixth = () => {
    return (
        <section className="Citysixthsection">
            <div className="container">
                <div className="Citysixthmain">

                    <h1>De cijfers</h1>

                    <div className="graph">
                        <h3>
                            Amsterdam average price/m2 by neighborhood
                            2020 - 2022 chart
                        </h3>

                        <ResponsiveContainer width="100%" height={350}>
                            <LineChart
                                data={chartData}
                                margin={{
                                    top: 15,
                                    right: 15,
                                    left: 0,
                                    bottom: 10
                                }}
                            >
                                <CartesianGrid
                                    stroke="#eeeeee"
                                    strokeDasharray="2 3"
                                />

                                <XAxis
                                    dataKey="quarter"
                                    angle={-90}
                                    textAnchor="end"
                                    interval={0}
                                    height={65}
                                    tick={{ fontSize: 10 }}
                                    axisLine={false}
                                    tickLine={false}
                                />

                                <YAxis
                                    domain={[14, 34]}
                                    tick={{ fontSize: 10 }}
                                    axisLine={false}
                                    tickLine={false}
                                    width={35}
                                />

                                <Tooltip />

                                <Legend
                                    verticalAlign="top"
                                    align="left"
                                    height={45}
                                    iconType="circle"
                                    iconSize={6}
                                    wrapperStyle={{ fontSize: "10px" }}
                                />

                                {Object.keys(lineColors).map((name) => (
                                    <Line
                                        key={name}
                                        type="linear"
                                        dataKey={name}
                                        stroke={lineColors[name]}
                                        strokeWidth={1.5}
                                        dot={{ r: 2 }}
                                        activeDot={{ r: 4 }}
                                    />
                                ))}
                            </LineChart>
                        </ResponsiveContainer>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default CitySixth;
