
// import React, { useEffect, useState } from "react";
// import AlertList from "./AlertList";
// import MapSection from "./MapSection";

// const getSeverity = (category) => {
//   switch (category.toLowerCase()) {
//     case "volcanoes":
//     case "earthquakes":
//     case "severe storms":
//       return { label: "Severe", color: "bg-blue-500" };
//     case "wildfires":
//     case "floods":
//       return { label: "Moderate", color: "bg-pink-400" };
//     default:
//       return { label: "High", color: "bg-red-700" };
//   }
// };

// const Dashboard = () => {
//   const [severeCount, setSevereCount] = useState(0);
//   const [totalCount, setTotalCount] = useState(0);

//   useEffect(() => {
//     fetch("https://eonet.gsfc.nasa.gov/api/v3/events")  //NASA EONET API
//       .then((res) => res.json())
//       .then((data) => {
//         const events = data.events || [];
//         const sliced = events.slice(0, 10);

//         const count = sliced.filter((event) => {
//           const category = event.categories[0]?.title || "Unknown";
//           return getSeverity(category).label === "Severe";
//         }).length;

//         setSevereCount(count);
//         setTotalCount(sliced.length);
//       })
//       .catch((err) => {
//         console.error("Error fetching dashboard alert count:", err);
//       });
//   }, []);

//   return (
//     <div className="p-6 bg-slate-200 min-h-screen">
//       <h1 className="text-3xl font-bold text-gray-800 mb-6">Dashboard</h1>

//       <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
//         <StatCard title="Total Alerts" value={totalCount} color="bg-blue-500" />
//         <StatCard title="Severe Alerts" value={severeCount} color="bg-red-500" />
//         <StatCard title="Safe Zones" value="003" color="bg-green-500" />
//         <StatCard title="Active Users" value="10000" color="bg-yellow-500" />
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//         <MapSection />
//         <AlertList />
//       </div>
//     </div>
//   );
// };

// const StatCard = ({ title, value, color }) => {
//   return (
//     <div className={`p-4 rounded-lg shadow-md text-white ${color}`}>
//       <h2 className="text-lg font-semibold">{title}</h2>
//       <p className="text-2xl font-bold">{value}</p>
//     </div>
//   );
// };

// export default Dashboard;


import React, { useEffect, useState } from "react";
import AlertList from "./AlertList";
import MapSection from "./MapSection";

const getSeverity = (category) => {
  switch (category.toLowerCase()) {
    case "volcanoes":
    case "earthquakes":
    case "severe storms":
      return { label: "Severe", color: "bg-blue-500" };
    case "wildfires":
    case "floods":
      return { label: "Moderate", color: "bg-pink-400" };
    default:
      return { label: "High", color: "bg-red-700" };
  }
};

const Dashboard = () => {
  const [severeCount, setSevereCount] = useState(0);
  const [totalCount, setTotalCount] = useState(0);

  useEffect(() => {
    fetch("https://eonet.gsfc.nasa.gov/api/v3/events")
      .then((res) => res.json())
      .then((data) => {
        const events = data.events || [];
        const sliced = events.slice(0, 10);

        const count = sliced.filter((event) => {
          const category = event.categories[0]?.title || "Unknown";
          return getSeverity(category).label === "Severe";
        }).length;

        setSevereCount(count);
        setTotalCount(sliced.length);
      })
      .catch((err) => {
        console.error("Error fetching dashboard alert count:", err);
      });
  }, []);

  return (
    <div className="p-6 bg-slate-200 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <StatCard title="Total Alerts" value={totalCount} color="bg-blue-500" />
        <StatCard title="Severe Alerts" value={severeCount} color="bg-red-500" />
        <StatCard title="Safe Zones" value="5" color="bg-green-500" />
        <StatCard title="Active Users" value="10000" color="bg-yellow-500" />
      </div>

      {/* ✅ Equal height enforced using flex-grow and min-h */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        <div className="min-h-[24rem] h-full">
          <MapSection />
        </div>
        <div className="min-h-[24rem] h-full">
          <AlertList />
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, color }) => {
  return (
    <div className={`p-4 rounded-lg shadow-md text-white ${color}`}>
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  );
};

export default Dashboard;
