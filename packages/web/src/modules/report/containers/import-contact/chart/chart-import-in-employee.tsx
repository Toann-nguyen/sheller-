// import {
//     Chart,
//     CommonSeriesSettings,
//     Legend,
//     Series,
//     Title,
//     Tooltip,
//     ValueAxis
// } from 'devextreme-react/chart';
// const maleAgeData = [
//     {
//         employee: "Hieunt",
//         qty_import: 45,
//         qty_fduplicate: 12
//     },
//     {
//         employee: "Nghiant34",
//         qty_import: 31,
//         qty_fduplicate: 25
//     },
//     {
//         employee: "Huong02",
//         qty_import: 100,
//         qty_fduplicate: 33
//     },
//     {
//         employee: "hoa024",
//         qty_import: 120,
//         qty_fduplicate: 23
//     },
//     {
//         employee: "Nghiantfe",
//         qty_import: 43,
//         qty_fduplicate: 11
//     },
//     {
//         employee: "Huong023",
//         qty_import: 89,
//         qty_fduplicate: 22
//     },
//     {
//         employee: "Hieunt43",
//         qty_import: 34,
//         qty_fduplicate: 11
//     },
//     {
//         employee: "Huong0209",
//         qty_import: 112,
//         qty_fduplicate: 23
//     },
//     {
//         employee: "Hieunt21",
//         qty_import: 89,
//         qty_fduplicate: 22
//     },
//     {
//         employee: "Hieunt32",
//         qty_import: 34,
//         qty_fduplicate: 11
//     },
//     {
//         employee: "Hieunt65",
//         qty_import: 112,
//         qty_fduplicate: 23
//     },
// ]
// export const ChartContactImportInEmployee = () => {
//     const customizeTooltip = (arg) => {
//         return {
//             text: `${arg.seriesName} : ${arg.valueText}`,
//         };
//     }
//     return <div className="w-full">
//         <Chart
//             id="chart"
//             dataSource={maleAgeData}
//         >
//             <CommonSeriesSettings argumentField="employee" type="stackedBar" />
//             <Series
//                 valueField="qty_import"
//                 name="SL contact nhập"
//                 color="#C2DBFF"
//             />
//             <Series
//                 valueField="qty_fduplicate"
//                 name="SL contact trùng"
//                 color="#FABDA5"
//             />
//             <ValueAxis position="left">
//                 <Title text="millions" />
//             </ValueAxis>
//             <Legend
//                 verticalAlignment="bottom"
//                 horizontalAlignment="center"
//                 itemTextPosition="top"
//             />
//             <Tooltip
//                 enabled={true}
//                 location="edge"
//                 customizeTooltip={customizeTooltip}
//             />
//         </Chart>
//     </div>

// }