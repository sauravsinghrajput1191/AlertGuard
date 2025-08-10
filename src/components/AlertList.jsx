
// import React, { useEffect, useState } from "react";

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

// const AlertList = () => {
//   const [liveAlerts, setLiveAlerts] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetch("https://eonet.gsfc.nasa.gov/api/v3/events")
//       .then((res) => res.json())
//       .then((data) => {
//         const events = data.events || [];
//         setLiveAlerts(events.slice(0, 10)); 
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error("Error fetching live disaster data:", err);
//         setLoading(false);
//       });
//   }, []);

//   return (
//     <div className="bg-white shadow-md p-4 rounded-lg">
//       <h2 className="text-xl font-bold mb-4">🌍 Live Disaster Alerts</h2>

//       {loading ? (
//         <p className="text-gray-500">Loading live alerts...</p>
//       ) : (
//         <ul>
//           {liveAlerts.map((event) => {
//             const category = event.categories[0]?.title || "Unknown";
//             const severity = getSeverity(category);

//             return (
//               <li key={event.id} className="border-b py-2">
//                 <span className="font-semibold">{event.title}</span>{" "}
//                 <span className="text-sm text-gray-500">({category})</span>
//                 <span
//                   className={`ml-2 px-2 py-1 rounded text-white ${severity.color}`}
//                 >
//                   {severity.label}
//                 </span>
//               </li>
//             );
//           })}
//         </ul>
//       )}
//     </div>
//   );
// };

// export default AlertList;


import React, { useEffect, useState } from "react";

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

const AlertList = () => {
  const [liveAlerts, setLiveAlerts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://eonet.gsfc.nasa.gov/api/v3/events")
      .then((res) => res.json())
      .then((data) => {
        const events = data.events || [];
        setLiveAlerts(events.slice(0, 10));
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching live disaster data:", err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="bg-white shadow-md p-4 rounded-lg h-full overflow-y-auto">
      <h2 className="text-xl font-bold mb-4">🌍 Live Disaster Alerts</h2>

      {loading ? (
        <p className="text-gray-500">Loading live alerts...</p>
      ) : (
        <ul>
          {liveAlerts.map((event) => {
            const category = event.categories[0]?.title || "Unknown";
            const severity = getSeverity(category);

            return (
              <li key={event.id} className="border-b py-2">
                <span className="font-semibold">{event.title}</span>{" "}
                <span className="text-sm text-gray-500">({category})</span>
                <span
                  className={`ml-2 px-2 py-1 rounded text-white ${severity.color}`}
                >
                  {severity.label}
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default AlertList;
