import Image from 'next/image';
import { TbBus } from "react-icons/tb";
import { IoTime, IoPeople } from "react-icons/io5";
import { FaRoute, FaMapMarkerAlt } from "react-icons/fa";

export default function RidePanel() {
  const routes = [
    { name: "Lefke", time: "15 min", passengers: "12/40", status: "On time" },
    { name: "Güzelyurt", time: "25 min", passengers: "28/40", status: "Delayed" },
    { name: "Doğancı", time: "8 min", passengers: "35/40", status: "On time" },
    { name: "Yedidalga", time: "32 min", passengers: "18/40", status: "On schedule" },
  ];

  const activeBuses = [
    { route: "Lefke", busNumber: "BUS-101", eta: "15 min" },
    { route: "Doğancı", busNumber: "BUS-103", eta: "8 min" },
    { route: "Güzelyurt", busNumber: "BUS-102", eta: "25 min" },
  ];

  return (
    <div className="h-full bg-white p-5 overflow-y-auto">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-black rounded-lg">
            <TbBus className="text-xl text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">School Bus Tracker</h1>
            <p className="text-sm text-gray-600">4 routes • 3 active buses</p>
          </div>
        </div>
      </div>

      {/* Route Selection */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <FaRoute className="text-gray-700" />
            <h2 className="font-semibold text-gray-900">Routes</h2>
          </div>
          <span className="text-xs text-gray-500">Select your route</span>
        </div>
        
        <div className="space-y-3">
          {routes.map((route, index) => (
            <div 
              key={index} 
              className="border border-gray-200 rounded-lg p-4 hover:border-gray-300 hover:shadow-sm transition-all cursor-pointer bg-white"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="relative w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                    <div className="relative w-6 h-6">
                      <Image
                        src="/bus.png"
                        alt="Bus"
                        fill
                        className="object-contain"
                        sizes="24px"
                        onError={() => {
                          // Fallback to icon if image fails to load
                          return <TbBus className="text-gray-600 text-xl" />;
                        }}
                      />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{route.name}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        route.status === 'On time' ? 'bg-green-100 text-green-800' :
                        route.status === 'Delayed' ? 'bg-red-100 text-red-800' :
                        'bg-blue-100 text-blue-800'
                      }`}>
                        {route.status}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-medium text-gray-900">{route.time}</div>
                  <div className="text-xs text-gray-500">ETA</div>
                </div>
              </div>
              
              <div className="flex items-center justify-between text-sm text-gray-600 border-t pt-3">
                <div className="flex items-center gap-1">
                  <IoPeople className="text-gray-400" />
                  <span>{route.passengers} seats</span>
                </div>
                <div className="flex items-center gap-1">
                  <IoTime className="text-gray-400" />
                  <span>Every 30 min</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

  

      {/* Actions */}
      <div className="space-y-3">
        <button className="w-full flex items-center justify-center gap-2 bg-black text-white py-3 rounded-lg font-medium hover:bg-gray-900 transition-colors">
          <FaMapMarkerAlt />
          Set Pickup Point
        </button>
        
        <div className="text-center">
          <p className="text-xs text-gray-500">
            Tap on a route or bus to see it on the map
          </p>
        </div>
      </div>
    </div>
  );
}