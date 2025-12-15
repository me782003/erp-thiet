import React, { useState } from "react";
import { Plus } from "lucide-react";
import { useUser } from "../../context/UserContext";
import FactoryShipList from "../FactoryDashboard/components/FactoryShipList";
import ShipmentDetailsModal from "../../Components/Modals/ShipmentDetailsModal";
import AddShipmentModal from "../../Components/Modals/AddNewShipment";
import ShipmentStats from "./components/ShipmentStats";
import initialShipments from "../../data/shipments";

const ShipmentsPage = () => {
  const { currentUser, setUser, clearUser, isLoggedIn, hasRole } = useUser();
  const [showAddShipment, setShowAddShipment] = useState(false);
  const [selectedShipment, setSelectedShipment] = useState(null);
  const [shipments, setShipments] = useState(initialShipments);
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">
          Shipment Management
        </h1>
        {(currentUser.role === "superadmin" ||
          currentUser.role === "factory") && (
          <button
            onClick={() => setShowAddShipment(true)}
            className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition-colors flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Shipment
          </button>
        )}
      </div>

      {/* Shipment Statistics */}
      <ShipmentStats shipments={shipments} />

      <FactoryShipList
        setSelectedShipment={setSelectedShipment}
        shipments={shipments}
        setShipments={setShipments}
      />

      {selectedShipment && (
        <ShipmentDetailsModal
          selectedShipment={selectedShipment}
          setSelectedShipment={setSelectedShipment}
        />
      )}
      {showAddShipment && (
        <AddShipmentModal
          showAddShipment={showAddShipment}
          setShowAddShipment={setShowAddShipment}
          setShipments={setShipments}
          shipments={shipments}
        />
      )}
    </div>
  );
};

export default ShipmentsPage;
