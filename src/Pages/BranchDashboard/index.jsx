import {
  Package,
  CheckCircle,
  Camera,
  Store,
  Download,
  Eye,
  Search,
  Filter,
  Grid3X3,
  List,
  Table,
  Calendar,
  SortAsc,
  SortDesc,
} from "lucide-react";
import { useState, useMemo, useEffect } from "react";
import { useUser } from "../../context/UserContext";
import initialShipments from "../../data/shipments";
import ReceiveShipmentModal from "../../Components/Modals/ReceiveShipmentModal";
import MarkInStoreDisplayModal from "../../Components/Modals/MarkInStoreDisplayModal";
import ShipmentDetailsModal from "../../Components/Modals/ShipmentDetailsModal";
import ImageSliderModal from "../../Components/Modals/ImageSliderModal";
import { Popconfirm } from "antd";

const BranchDashboard = () => {
  const { currentUser, setUser, clearUser, isLoggedIn, hasRole } = useUser();
  const [shipments, setShipments] = useState(initialShipments);
  const [showReceiveModal, setShowReceiveModal] = useState(false);
  const [showDisplayModal, setShowDisplayModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedShipment, setSelectedShipment] = useState(null);

  // Filter and view states
  const [viewMode, setViewMode] = useState("cards"); // cards, list, table
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("all");
  const [sortBy, setSortBy] = useState("created");
  const [sortOrder, setSortOrder] = useState("desc");
  const [showImageSlider, setShowImageSlider] = useState(false);
  const [selectedImages, setSelectedImages] = useState([]);
  const [imageStartIndex, setImageStartIndex] = useState(0);

  // Handler functions
  const handleReceiveShipment = (shipmentId, images) => {
    setShipments((prevShipments) =>
      prevShipments.map((shipment) =>
        shipment.id === shipmentId
          ? {
              ...shipment,
              status: "Received",
              branchReceiveImages: images.map((img) => img.preview),
              timestamps: {
                ...shipment.timestamps,
                branchReceive: new Date(),
              },
            }
          : shipment
      )
    );
  };

  const handleMarkInStoreDisplay = (shipmentId, images) => {
    setShipments((prevShipments) =>
      prevShipments.map((shipment) =>
        shipment.id === shipmentId
          ? {
              ...shipment,
              status: "On Display",
              displayImages: images.map((img) => img.preview),
              timestamps: {
                ...shipment.timestamps,
                display: new Date(),
              },
            }
          : shipment
      )
    );
  };

  const openReceiveModal = (shipment) => {
    setSelectedShipment(shipment);
    setShowReceiveModal(true);
  };

  const openDisplayModal = (shipment) => {
    setSelectedShipment(shipment);
    setShowDisplayModal(true);
  };

  const openDetailsModal = (shipment) => {
    // return
    setSelectedShipment(shipment);
    setShowDetailsModal(true);
  };

  const openImageSlider = (images, startIndex = 0) => {
    setSelectedImages(images);
    setImageStartIndex(startIndex);
    setShowImageSlider(true);
  };

  const handleUpdateImages = (shipmentId, images, imageType) => {
    setShipments((prevShipments) =>
      prevShipments.map((shipment) =>
        shipment.id === shipmentId
          ? {
              ...shipment,
              [`${imageType}Images`]: [
                ...(shipment[`${imageType}Images`] || []),
                ...images.map((img) => img.preview),
              ],
            }
          : shipment
      )
    );
  };

  // Filter and sort shipments
  const filteredAndSortedShipments = useMemo(() => {
    let filtered = shipments.filter((shipment) => {
      // Status filter
      if (statusFilter !== "all" && shipment.status !== statusFilter)
        return false;

      // Search filter
      if (searchTerm) {
        const searchLower = searchTerm.toLowerCase();
        const matchesSearch =
          shipment.bakeryType.toLowerCase().includes(searchLower) ||
          shipment.driver.toLowerCase().includes(searchLower) ||
          shipment.branch.toLowerCase().includes(searchLower) ||
          shipment.id.toString().includes(searchLower);
        if (!matchesSearch) return false;
      }

      // Date filter
      if (dateFilter !== "all") {
        const shipmentDate = new Date(shipment.timestamps.created);
        const now = new Date();
        const daysDiff = Math.floor(
          (now - shipmentDate) / (1000 * 60 * 60 * 24)
        );

        switch (dateFilter) {
          case "today":
            return daysDiff === 0;
          case "week":
            return daysDiff <= 7;
          case "month":
            return daysDiff <= 30;
          default:
            return true;
        }
      }

      return true;
    });

    // Sort shipments
    return filtered.sort((a, b) => {
      let aValue, bValue;

      switch (sortBy) {
        case "created":
          aValue = new Date(a.timestamps.created);
          bValue = new Date(b.timestamps.created);
          break;
        case "delivery":
          aValue = new Date(a.timestamps.delivery || 0);
          bValue = new Date(b.timestamps.delivery || 0);
          break;
        case "bakeryType":
          aValue = a.bakeryType.toLowerCase();
          bValue = b.bakeryType.toLowerCase();
          break;
        case "quantity":
          aValue = a.quantity;
          bValue = b.quantity;
          break;
        default:
          aValue = new Date(a.timestamps.created);
          bValue = new Date(b.timestamps.created);
      }

      if (sortOrder === "asc") {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });
  }, [shipments, searchTerm, statusFilter, dateFilter, sortBy, sortOrder]);

  // Get arrived shipments (Delivered and Received status)
  const arrivedShipments = filteredAndSortedShipments.filter(
    (s) =>
      s.status === "Delivered" ||
      s.status === "Received" ||
      s.status === "On Display" ||
      s.status === "Sold"
  );

  useEffect(() => {
    console.log("showDetailsModal", showDetailsModal);
  }, [showDetailsModal]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Branch Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center">
            <div className="bg-blue-100 p-3 rounded-full">
              <Package className="w-6 h-6 text-blue-600" />
            </div>
            <div className="mr-4">
              <p className="text-2xl font-bold text-gray-900">
                {shipments.filter((s) => s.status === "Received").length}
              </p>
              <p className="text-gray-600">Received Shipments</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center">
            <div className="bg-purple-100 p-3 rounded-full">
              <Store className="w-6 h-6 text-purple-600" />
            </div>
            <div className="mr-4">
              <p className="text-2xl font-bold text-gray-900">
                {shipments.filter((s) => s.status === "On Display").length}
              </p>
              <p className="text-gray-600">On Display</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center">
            <div className="bg-green-100 p-3 rounded-full">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <div className="mr-4">
              <p className="text-2xl font-bold text-gray-900">
                {shipments.filter((s) => s.status === "Sold").length}
              </p>
              <p className="text-gray-600">Sold</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                Arrived Shipments
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                {arrivedShipments.length} shipments ready for processing
              </p>
            </div>

            {/* View Toggle */}
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">View:</span>
              <div className="flex bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setViewMode("cards")}
                  className={`p-2 rounded-md transition-colors ${
                    viewMode === "cards"
                      ? "bg-white text-gray-900 shadow-sm"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <Grid3X3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2 rounded-md transition-colors ${
                    viewMode === "list"
                      ? "bg-white text-gray-900 shadow-sm"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode("table")}
                  className={`p-2 rounded-md transition-colors ${
                    viewMode === "table"
                      ? "bg-white text-gray-900 shadow-sm"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <Table className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="p-6 border-b border-gray-200 bg-gray-50">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search shipments..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              />
            </div>

            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
            >
              <option value="all">All Status</option>
              <option value="Delivered">Delivered</option>
              <option value="Received">Received</option>
              <option value="On Display">On Display</option>
              <option value="Sold">Sold</option>
            </select>

            {/* Date Filter */}
            <select
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
            >
              <option value="all">All Time</option>
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
            </select>

            {/* Sort */}
            <div className="flex gap-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              >
                <option value="created">Created Date</option>
                <option value="delivery">Delivery Date</option>
                <option value="bakeryType">Bakery Type</option>
                <option value="quantity">Quantity</option>
              </select>
              <button
                onClick={() =>
                  setSortOrder(sortOrder === "asc" ? "desc" : "asc")
                }
                className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                {sortOrder === "asc" ? (
                  <SortAsc className="w-4 h-4" />
                ) : (
                  <SortDesc className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>
        </div>

        {arrivedShipments.length === 0 ? (
          <div className="p-12 text-center">
            <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No arrived shipments
            </h3>
            <p className="text-gray-600">
              New shipments will appear here when they arrive at your branch.
            </p>
          </div>
        ) : (
          <div className="p-6 overflow-x-auto">
            {viewMode === "cards" && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {arrivedShipments.map((shipment) => (
                  <div
                    key={shipment.id}
                    className={`bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow cursor-pointer 
                    
                      ${shipment.status === "Sold" ? "!bg-green-50 border-green-600 border-dashed shadow-inner" : ""}
                `}
                    // onClick={(e) => {
                    //   console.log(e);
                    //   e.stopPropagation();
                    //   openDetailsModal(shipment);
                    // }}
                  >
                    {/* Shipment Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 text-lg mb-1">
                          {shipment.bakeryType}
                        </h3>
                        <p className="text-sm text-gray-600">
                          ID: #{shipment.id}
                        </p>
                      </div>
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          shipment.status === "Delivered"
                            ? "bg-green-100 text-green-800"
                            : shipment.status === "Received"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-gray-100 text-gray-800"
                        }`}
                      >
                        {shipment.status}
                      </span>
                    </div>

                    {/* Shipment Details */}
                    <div className="space-y-2 mb-6">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Quantity:</span>
                        <span className="font-medium text-gray-900">
                          {shipment.quantity}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Driver:</span>
                        <span className="font-medium text-gray-900">
                          {shipment.driver}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Branch:</span>
                        <span className="font-medium text-gray-900">
                          {shipment.branch}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Arrived:</span>
                        <span className="font-medium text-gray-900">
                          {shipment.timestamps.delivery
                            ? new Date(
                                shipment.timestamps.delivery
                              ).toLocaleDateString()
                            : "N/A"}
                        </span>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div
                      className="space-y-3"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {shipment.status === "Delivered" && (
                        <button
                          onClick={() => openReceiveModal(shipment)}
                          className="w-full bg-green-600 text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
                        >
                          <Download className="w-4 h-4" />
                          Receive Shipment
                        </button>
                      )}
                      {shipment.status === "Received" && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedShipment(shipment);
                            setShowDisplayModal(true);
                          }}
                          className="w-full bg-purple-600 text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors flex items-center justify-center gap-2"
                        >
                          <Store className="w-4 h-4" />
                          Mark as In Store Display
                        </button>
                      )}
                      {shipment.status === "On Display" && (
                        <Popconfirm
                          title="Are you sure you want to mark all as sold?"
                          onConfirm={(e) => {
                            e.stopPropagation();
                            // Implement your mark as sold logic here, e.g.:
                            setShipments((prevShipments) =>
                              prevShipments.map((s) =>
                                s.id === shipment.id
                                  ? {
                                      ...s,
                                      status: "Sold",
                                      timestamps: {
                                        ...s.timestamps,
                                        sold: new Date(),
                                      },
                                    }
                                  : s
                              )
                            );
                          }}
                          onCancel={(e) => e && e.stopPropagation()}
                          okText="Yes"
                          cancelText="No"
                        >
                          <button
                            onClick={(e) => e.stopPropagation()}
                            className="w-full border-2 border-blue-600 text-blue-600 hover:text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                          >
                            <CheckCircle className="w-4 h-4" />
                            Mark as Sold All
                          </button>
                        </Popconfirm>
                      )}
                      {shipment.status === "Sold" && (
                        <div
                          className="w-full  text-green-700 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2"
                          onClick={(e) => {
                            e.stopPropagation();
                          }}
                        >
                          <CheckCircle className="w-4 h-4" />
                          Sold All
                        </div>
                      )}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          openDetailsModal(shipment);
                        }}
                        className="w-full bg-gray-600 text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-700 transition-colors flex items-center justify-center gap-2"
                      >
                        <Eye className="w-4 h-4" />
                        View Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {viewMode === "list" && (
              <div className="space-y-4 min-w-[999px]  relative !overflow-auto">
                {arrivedShipments.map((shipment) => (
                  <div
                    key={shipment.id}
                    className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
                    onClick={() => openDetailsModal(shipment)}
                  >
                    <div className=" whitespace-nowrap flex items-center justify-between">
                      <div className="flex-1 grid  grid-cols-5 gap-4">
                        <div>
                          <h3 className="font-semibold text-gray-900">
                            {shipment.bakeryType}
                          </h3>
                          <p className="text-sm text-gray-600">
                            ID: #{shipment.id}
                          </p>
                        </div>
                        <div className="w-fit">
                          <p className="text-sm text-gray-600">Quantity</p>
                          <p className="font-medium text-gray-900">
                            {shipment.quantity}
                          </p>
                        </div>
                        <div className="w-fit">
                          <p className="text-sm text-gray-600">Driver</p>
                          <p className="font-medium text-gray-900">
                            {shipment.driver}
                          </p>
                        </div>
                        <div className="w-fit">
                          <p className="text-sm text-gray-600">Branch</p>
                          <p className="font-medium text-gray-900">
                            {shipment.branch}
                          </p>
                        </div>
                        <div className="w-fit">
                          <p className="text-sm text-gray-600">Arrived</p>
                          <p className="font-medium text-gray-900">
                            {shipment.timestamps.delivery
                              ? new Date(
                                  shipment.timestamps.delivery
                                ).toLocaleDateString()
                              : "N/A"}
                          </p>
                        </div>
                      </div>
                      <div
                        className="flex items-center gap-3 ml-4"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <span
                          className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                            shipment.status === "Delivered"
                              ? "bg-green-100 text-green-800"
                              : shipment.status === "Received"
                              ? "bg-blue-100 text-blue-800"
                              : "bg-gray-100 text-gray-800"
                          }`}
                        >
                          {shipment.status}
                        </span>
                        {shipment.status === "Delivered" && (
                          <button
                            onClick={() => openReceiveModal(shipment)}
                            className="bg-green-600 text-white px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors flex items-center gap-1"
                          >
                            <Download className="w-3 h-3" />
                            Receive
                          </button>
                        )}
                        {shipment.status === "Received" && (
                          <button
                            onClick={() => openDisplayModal(shipment)}
                            className="bg-purple-600 text-white px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors flex items-center gap-1"
                          >
                            <Store className="w-3 h-3" />
                            Display
                          </button>
                        )}
                        <button
                          onClick={() => openDetailsModal(shipment)}
                          className="bg-gray-600 text-white px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-gray-700 transition-colors flex items-center gap-1"
                        >
                          <Eye className="w-3 h-3" />
                          Details
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {viewMode === "table" && (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        ID
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Bakery Type
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Quantity
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Driver
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Branch
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Arrived
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {arrivedShipments.map((shipment) => (
                      <tr
                        key={shipment.id}
                        className="hover:bg-gray-50 cursor-pointer"
                        onClick={() => openDetailsModal(shipment)}
                      >
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          #{shipment.id}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {shipment.bakeryType}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {shipment.quantity}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {shipment.driver}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {shipment.branch}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span
                            className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                              shipment.status === "Delivered"
                                ? "bg-green-100 text-green-800"
                                : shipment.status === "Received"
                                ? "bg-blue-100 text-blue-800"
                                : "bg-gray-100 text-gray-800"
                            }`}
                          >
                            {shipment.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {shipment.timestamps.delivery
                            ? new Date(
                                shipment.timestamps.delivery
                              ).toLocaleDateString()
                            : "N/A"}
                        </td>
                        <td
                          className="px-6 py-4 whitespace-nowrap text-sm font-medium"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <div className="flex gap-2">
                            {shipment.status === "Delivered" && (
                              <button
                                onClick={() => openReceiveModal(shipment)}
                                className="bg-green-600 text-white px-3 py-1 rounded-lg text-xs font-medium hover:bg-green-700 transition-colors flex items-center gap-1"
                              >
                                <Download className="w-3 h-3" />
                                Receive
                              </button>
                            )}
                            {shipment.status === "Received" && (
                              <button
                                onClick={() => openDisplayModal(shipment)}
                                className="bg-purple-600 text-white px-3 py-1 rounded-lg text-xs font-medium hover:bg-purple-700 transition-colors flex items-center gap-1"
                              >
                                <Store className="w-3 h-3" />
                                Display
                              </button>
                            )}
                            <button
                              onClick={() => openDetailsModal(shipment)}
                              className="bg-gray-600 text-white px-3 py-1 rounded-lg text-xs font-medium hover:bg-gray-700 transition-colors flex items-center gap-1"
                            >
                              <Eye className="w-3 h-3" />
                              View
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Modals */}
      <ReceiveShipmentModal
        showModal={showReceiveModal}
        setShowModal={setShowReceiveModal}
        shipment={selectedShipment}
        onReceiveShipment={handleReceiveShipment}
      />

      <MarkInStoreDisplayModal
        showModal={showDisplayModal}
        setShowModal={setShowDisplayModal}
        shipment={selectedShipment}
        setSelectedShipment={setSelectedShipment}
        onMarkInStoreDisplay={handleMarkInStoreDisplay}
      />

      {showDetailsModal && (
        <ShipmentDetailsModal
          setShowDetailsModal={setShowDetailsModal}
          selectedShipment={selectedShipment}
          setSelectedShipment={setSelectedShipment}
        />
      )}

      <ImageSliderModal
        images={selectedImages}
        isOpen={showImageSlider}
        onClose={() => setShowImageSlider(false)}
        startIndex={imageStartIndex}
      />
    </div>
  );
};

export default BranchDashboard;
