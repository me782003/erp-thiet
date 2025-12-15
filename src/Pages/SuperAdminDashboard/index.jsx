import React, { useState, useMemo } from "react";
import { Package, Truck, Clock, CheckCircle } from "lucide-react";
import { Button, Space } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import initialShipments from "../../data/shipments";
import FactoryShipList from "../FactoryDashboard/components/FactoryShipList";
import ShipmentDetailsModal from "../../Components/Modals/ShipmentDetailsModal";
import AddShipmentModal from "../../Components/Modals/AddNewShipment";

export default function SuperAdminDashboard() {
  const [shipments, setShipments] = useState(initialShipments);
  const [selectedShipment, setSelectedShipment] = useState(null);
  const [showAddShipment, setShowAddShipment] = useState(false);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center">
            <div className="bg-blue-100 p-3 rounded-full">
              <Package className="w-6 h-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-2xl font-bold text-gray-900">
                {shipments.length}
              </p>
              <p className="text-gray-600">Total Shipments</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center">
            <div className="bg-green-100 p-3 rounded-full">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-2xl font-bold text-gray-900">
                {shipments.filter((s) => s.status === "Delivered").length}
              </p>
              <p className="text-gray-600">Delivered</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center">
            <div className="bg-yellow-100 p-3 rounded-full">
              <Truck className="w-6 h-6 text-yellow-600" />
            </div>
            <div className="ml-4">
              <p className="text-2xl font-bold text-gray-900">
                {shipments.filter((s) => s.status === "In Transit").length}
              </p>
              <p className="text-gray-600">In Transit</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center">
            <div className="bg-purple-100 p-3 rounded-full">
              <Clock className="w-6 h-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-2xl font-bold text-gray-900">2.5 hours</p>
              <p className="text-gray-600">Average Transit Time</p>
            </div>
          </div>
        </div>
      </div>

      {/* Shipments Section */}
      <div className="space-y-5">
        <div className="p-6 border-b border-gray-200 bg-white rounded-xl shadow-sm border">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900">
              Current Shipments
            </h2>
            <Space>
              <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={() => setShowAddShipment(true)}
              >
                Add Shipment
              </Button>
            </Space>
          </div>
        </div>

          <FactoryShipList
            shipments={shipments}
            setShipments={setShipments}
            setSelectedShipment={setSelectedShipment}
          />
      </div>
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
}
