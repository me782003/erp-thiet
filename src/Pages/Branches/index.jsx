import React, { useState, useEffect } from "react";
import DataTable, {
  getColumnDateProps,
  getColumnFiltersProps,
  getColumnSearchProps,
} from "./../../utils/DataTable";
import EditBranchModal from "./components/EditBranchModal";
import {
  Store,
  MapPin,
  Phone,
  Mail,
  User,
  Plus,
  Edit,
  Trash2,
  Eye,
  Search,
  MoreVertical,
  Clock,
  Package,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  X,
  Building,
  Grid,
  List,
} from "lucide-react";

import { Table, Tag, Button, Space, Popconfirm } from "antd";
import { EyeOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";
import { formatDate } from "../../lib/formateDate";

const BranchesPage = () => {
  // Mock data for branches
  const [branches, setBranches] = useState([
    {
      id: 1,
      name: "Maadi Branch",
      nameEn: "Maadi Branch",
      address: "15 Al-Nasr Street, Maadi, Cairo",
      phone: "+20 2 2358-1234",
      email: "maadi@bakery.com",
      manager: "Fatima Ali",
      managerPhone: "+20 10 1234-5678",
      storeCode: "12345",
      status: "active",
      openingHours: "07:00 - 22:00",
      establishedDate: "2020-01-15",
      totalShipments: 156,
      monthlyShipments: 24,
      averageDeliveryTime: "2.5 hours",
      lastShipment: "2024-01-15T14:30:00",
      coordinates: { lat: 29.9602, lng: 31.2569 },
      performance: {
        onTimeDelivery: 95,
        qualityScore: 4.8,
        customerSatisfaction: 4.7,
      },
      created_at: "2020-01-01T09:00:00Z",
      updated_at: "2024-01-10T10:00:00Z",
    },
    {
      id: 2,
      name: "Nasr City Branch",
      nameEn: "Nasr City Branch",
      address: "45 Mustafa Al-Nahhas Street, Nasr City, Cairo",
      phone: "+20 2 2274-5678",
      email: "nasrcity@bakery.com",
      manager: "Ahmed Mohamed",
      managerPhone: "+20 10 9876-5432",
      storeCode: "12345",
      status: "active",
      openingHours: "06:30 - 23:00",
      establishedDate: "2019-06-20",
      totalShipments: 203,
      monthlyShipments: 31,
      averageDeliveryTime: "1.8 hours",
      lastShipment: "2024-01-15T16:45:00",
      coordinates: { lat: 30.0626, lng: 31.3219 },
      performance: {
        onTimeDelivery: 92,
        qualityScore: 4.6,
        customerSatisfaction: 4.5,
      },
      created_at: "2019-06-01T08:30:00Z",
      updated_at: "2024-01-12T12:00:00Z",
    },
    {
      id: 3,
      name: "Zamalek Branch",
      nameEn: "Zamalek Branch",
      address: "12 26th July Street, Zamalek, Cairo",
      phone: "+20 2 2735-9012",
      email: "zamalek@bakery.com",
      manager: "Nora Hassan",
      managerPhone: "+20 10 5555-1234",
      storeCode: "12345",
      status: "maintenance",
      openingHours: "08:00 - 21:00",
      establishedDate: "2018-03-10",
      totalShipments: 89,
      monthlyShipments: 0,
      averageDeliveryTime: "3.2 hours",
      lastShipment: "2024-01-10T12:15:00",
      coordinates: { lat: 30.0616, lng: 31.2194 },
      performance: {
        onTimeDelivery: 88,
        qualityScore: 4.4,
        customerSatisfaction: 4.3,
      },
      created_at: "2018-03-01T10:00:00Z",
      updated_at: "2024-01-09T15:00:00Z",
    },
    {
      id: 4,
      name: "Mohandessin Branch",
      nameEn: "Mohandessin Branch",
      address: "78 Arab League Street, Mohandessin, Giza",
      phone: "+20 2 3344-7890",
      email: "mohandessin@bakery.com",
      manager: "Mohamed Abdullah",
      managerPhone: "+20 10 7777-8888",
      storeCode: "12345",
      status: "active",
      openingHours: "07:30 - 22:30",
      establishedDate: "2021-09-05",
      totalShipments: 67,
      monthlyShipments: 18,
      averageDeliveryTime: "2.1 hours",
      lastShipment: "2024-01-15T11:20:00",
      coordinates: { lat: 30.0581, lng: 31.2067 },
      performance: {
        onTimeDelivery: 97,
        qualityScore: 4.9,
        customerSatisfaction: 4.8,
      },
      created_at: "2021-09-01T11:00:00Z",
      updated_at: "2024-01-13T09:30:00Z",
    },
  ]);

  const [filteredBranches, setFilteredBranches] = useState(branches);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedBranch, setSelectedBranch] = useState(null);
  const [editingBranch, setEditingBranch] = useState(null);
  const [viewMode, setViewMode] = useState("list"); // 'grid' or 'list'
  const [sortBy, setSortBy] = useState("name");
  const [sortOrder, setSortOrder] = useState("asc");

  // Filter and search branches
  useEffect(() => {
    let filtered = branches.filter((branch) => {
      const matchesSearch =
        branch.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        branch.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
        branch.manager.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus =
        statusFilter === "all" || branch.status === statusFilter;
      return matchesSearch && matchesStatus;
    });

    // Sort branches
    filtered.sort((a, b) => {
      let aVal = a[sortBy];
      let bVal = b[sortBy];

      if (typeof aVal === "string") {
        aVal = aVal.toLowerCase();
        bVal = bVal.toLowerCase();
      }

      if (sortOrder === "asc") {
        return aVal < bVal ? -1 : aVal > bVal ? 1 : 0;
      } else {
        return aVal > bVal ? -1 : aVal < bVal ? 1 : 0;
      }
    });

    setFilteredBranches(filtered);
  }, [branches, searchTerm, statusFilter, sortBy, sortOrder]);

  const getStatusColor = (status) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800";
      case "maintenance":
        return "bg-yellow-100 text-yellow-800";
      case "inactive":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case "active":
        return "Active";
      case "maintenance":
        return "Maintenance";
      case "inactive":
        return "Inactive";
      default:
        return "Unknown";
    }
  };

  const getPerformanceColor = (score) => {
    if (score >= 95) return "text-green-600";
    if (score >= 85) return "text-yellow-600";
    return "text-red-600";
  };

  const deleteBranch = (branchId) => {
    setBranches(branches.filter((branch) => branch.id !== branchId));
    setShowDetailsModal(false);
  };

  const updateBranch = (updatedBranch) => {
    setBranches(
      branches.map((branch) =>
        branch.id === updatedBranch.id ? updatedBranch : branch
      )
    );
  };

  const handleEditBranch = (branch) => {
    setEditingBranch(branch);
    setShowEditModal(true);
  };

  // Add Branch Modal Component
  const AddBranchModal = () => {
    const [formData, setFormData] = useState({
      name: "",
      nameEn: "",
      address: "",
      phone: "",
      email: "",
      manager: "",
      managerPhone: "",
      storeCode: "12345",
      openingHours: "07:00 - 22:00",
      status: "active",
    });

    const [errors, setErrors] = useState({});

    const validateForm = () => {
      const newErrors = {};
      if (!formData.name.trim()) newErrors.name = "Branch name is required";
      if (!formData.address.trim()) newErrors.address = "Address is required";
      if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
      if (!formData.manager.trim())
        newErrors.manager = "Manager name is required";

      setErrors(newErrors);
      return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
      e.preventDefault();
      if (validateForm()) {
        const newBranch = {
          id: branches.length + 1,
          ...formData,
          establishedDate: new Date().toISOString().split("T")[0],
          totalShipments: 0,
          monthlyShipments: 0,
          averageDeliveryTime: "0 hours",
          lastShipment: null,
          coordinates: { lat: 30.0444, lng: 31.2357 },
          performance: {
            onTimeDelivery: 0,
            qualityScore: 0,
            customerSatisfaction: 0,
          },
        };
        setBranches([...branches, newBranch]);
        setShowAddModal(false);
      }
    };

    return (
      <div className="fixed  !m-0 inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
          <div className="p-6 border-b border-gray-200 flex justify-between items-center">
            <h2 className="text-xl font-bold text-gray-900">Add New Branch</h2>
            <button
              onClick={() => setShowAddModal(false)}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Branch Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 ${
                    errors.name ? "border-red-300" : "border-gray-300"
                  }`}
                  placeholder="Example: Maadi Branch"
                />
                {errors.name && (
                  <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Store Code
                </label>
                <input
                  type="text"
                  value={formData.nameEn}
                  onChange={(e) =>
                    setFormData({ ...formData, nameEn: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
                  placeholder="12345"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Address Location <span className="text-red-500">*</span>
                </label>
                <input
                  value={formData.address}
                  onChange={(e) =>
                    setFormData({ ...formData, address: e.target.value })
                  }
                  rows="3"
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 ${
                    errors.address ? "border-red-300" : "border-gray-300"
                  }`}
                  placeholder="Complete branch address"
                />
                {errors.address && (
                  <p className="text-red-500 text-sm mt-1">{errors.address}</p>
                )}
              </div>

              {/* <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 ${
                    errors.phone ? "border-red-300" : "border-gray-300"
                  }`}
                  placeholder="+20 2 1234-5678"
                />
                {errors.phone && (
                  <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
                )}
              </div> */}

              {/* <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
                  placeholder="branch@bakery.com"
                />
              </div> */}

              {/* <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Manager Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.manager}
                  onChange={(e) =>
                    setFormData({ ...formData, manager: e.target.value })
                  }
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 ${
                    errors.manager ? "border-red-300" : "border-gray-300"
                  }`}
                  placeholder="Branch manager name"
                />
                {errors.manager && (
                  <p className="text-red-500 text-sm mt-1">{errors.manager}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Manager Phone
                </label>
                <input
                  type="tel"
                  value={formData.managerPhone}
                  onChange={(e) =>
                    setFormData({ ...formData, managerPhone: e.target.value })
                    storeCode:"12345",
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
                  placeholder="+20 10 1234-5678"
                />
              </div> */}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Opening Hours
                </label>
                <input
                  type="text"
                  value={formData.openingHours}
                  onChange={(e) =>
                    setFormData({ ...formData, openingHours: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
                  placeholder="07:00 - 22:00"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Branch Status
                </label>
                <select
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({ ...formData, status: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
                >
                  <option value="active">Active</option>
                  <option value="maintenance">Maintenance</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
            </div>

            <div className="flex gap-3 mt-8">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="flex-1 px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
              >
                Add Branch
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  // Branch Details Modal
  const BranchDetailsModal = () => {
    if (!selectedBranch) return null;

    return (
      <div className="fixed !m-0 inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-xl shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
          <div className="p-6 border-b border-gray-200 flex justify-between items-center">
            <h2 className="text-xl font-bold text-gray-900">
              {selectedBranch.name} Details
            </h2>
            <button
              onClick={() => setShowDetailsModal(false)}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="p-6">
            <div className="">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                <div className="space-y-6 col-span-1 border border-gray-200 rounded-lg">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h3 className="font-medium text-gray-900 mb-3 flex items-center">
                      <Building className="w-5 h-5 ml-2" />
                      Basic Information
                    </h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Name:</span>
                        <span className="font-medium">
                          {selectedBranch.name}
                        </span>
                      </div>

                      <div className="flex justify-between items-start">
                        <span className="text-gray-600">Address:</span>
                        <span className="font-medium text-right max-w-xs">
                          {selectedBranch.address}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Status:</span>
                        <span
                          className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                            selectedBranch.status
                          )}`}
                        >
                          {getStatusText(selectedBranch.status)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                  <h3 className="font-medium text-gray-900 mb-3 flex items-center">
                    <Package className="w-5 h-5 ml-2" />
                    Shipment Statistics
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-blue-600">
                        {selectedBranch.totalShipments}
                      </p>
                      <p className="text-gray-600 text-sm">Total Shipments</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-green-600">
                        {selectedBranch.monthlyShipments}
                      </p>
                      <p className="text-gray-600 text-sm">This Month</p>
                    </div>
                  </div>
                  <div className="mt-4">
                    <div className="flex justify-between">
                      <span className="text-gray-600">
                        Average Delivery Time:
                      </span>
                      <span className="font-medium">
                        {selectedBranch.averageDeliveryTime}
                      </span>
                    </div>
                    {selectedBranch.lastShipment && (
                      <div className="flex justify-between mt-2">
                        <span className="text-gray-600">Last Shipment:</span>
                        <span className="font-medium">
                          {new Date(
                            selectedBranch.lastShipment
                          ).toLocaleDateString("en-US")}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 col-span-3">
                <h3 className="font-medium text-gray-900 mb-3 flex items-center">
                  <Clock className="w-5 h-5 ml-2" />
                  Additional Information
                </h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Opening Hours:</span>
                    <span className="font-medium">
                      {selectedBranch.openingHours}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 mt-8">
              <button
                onClick={() => {
                  handleEditBranch(selectedBranch);
                  setShowDetailsModal(false);
                }}
                className="flex-1 bg-orange-600 text-white py-2 px-4 rounded-lg hover:bg-orange-700 transition-colors flex items-center justify-center gap-2"
              >
                <Edit className="w-4 h-4" />
                Edit Branch
              </button>
              <button
                onClick={() => deleteBranch(selectedBranch.id)}
                className="flex-1 bg-red-600 text-white py-2 px-4 rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center gap-2"
              >
                <Trash2 className="w-4 h-4" />
                Delete Branch
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const activeBranches = branches.filter(
    (branch) => branch.status === "active"
  ).length;
  const inactiveBranches = branches.filter(
    (branch) => branch.status === "maintenance"
  ).length;
  const totalShipments = branches.reduce(
    (total, branch) => total + branch.totalShipments,
    0
  );

  const columns = [
    {
      title: "Branch Name",
      dataIndex: "name",
      key: "name",
      fixed: true,
      sorter: (a, b) => a.name.localeCompare(b.name),
      ...getColumnSearchProps("name"),
      render: (text, record) => (
        <div>
          <div className="font-medium text-gray-900">{record.name}</div>
          <div className="text-gray-500 text-sm">Code: {record.storeCode}</div>
        </div>
      ),
    },
    {
      title: "Address Location",
      dataIndex: "address",
      key: "address",
      render: (address) => (
        <span className="text-gray-900">{address?.slice(0, 40)}...</span>
      ),
      sorter: (a, b) => a.address.localeCompare(b.address),
      ...getColumnSearchProps("address"),
    },

    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => (
        <Tag className={getStatusColor(status)}>{getStatusText(status)}</Tag>
      ),
      ...getColumnFiltersProps("status", [
        { text: "Active", value: "active" },
        { text: "Maintenance", value: "maintenance" },
        { text: "Inactive", value: "inactive" },
      ]),
    },
    {
      title: "Shipments",
      dataIndex: "totalShipments",
      key: "shipments",
      render: (text, record) => (
        <div>
          <div className="text-gray-900">{record.totalShipments}</div>
          <div className="text-gray-500 text-sm">
            {record.monthlyShipments} this month
          </div>
        </div>
      ),
    },
    {
      title: "Performance",
      dataIndex: "performance",
      key: "performance",
      render: (performance) => (
        <div>
          <div
            className={`font-medium ${getPerformanceColor(
              performance?.onTimeDelivery
            )}`}
          >
            {performance?.onTimeDelivery}%
          </div>
          <div className="text-gray-500 text-sm">On-time delivery</div>
        </div>
      ),
    },
    {
      title: "Created At",
      dataIndex: "created_at",
      key: "created_at",
      render: (created_at) => <div>{formatDate(created_at)}</div>,
      sorter: (a, b) => a.created_at.localeCompare(b.created_at),
      ...getColumnDateProps("created_at"),
    },
    {
      title: "Updated At",
      dataIndex: "updated_at",
      key: "updated_at",
      render: (updated_at) => <div>{formatDate(updated_at)}</div>,
      sorter: (a, b) => a.updated_at.localeCompare(b.updated_at),
      ...getColumnDateProps("updated_at"),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space>
          <Button
            icon={<EyeOutlined />}
            className="text-blue-600 hover:text-blue-800"
            onClick={() => {
              setSelectedBranch(record);
              setShowDetailsModal(true);
            }}
          />
          <Button
            // type=""
            icon={<EditOutlined />}
            className="text-blue-600 hover:text-blue-800"
            onClick={() => handleEditBranch(record)}
          />
          <Popconfirm
            title="Are you sure you want to delete this branch?"
            onConfirm={() => deleteBranch(record.id)}
            okText="Delete"
            okButtonProps={{ danger: true }}
            cancelText="No"
          >
            <Button danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const table = {
    header: columns,
    rows: filteredBranches,
  };

  return (
    <div className="space-y-6 p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Branch Management
          </h1>
          <p className="text-gray-600 mt-1">
            Manage and track all bakery branches
          </p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition-colors flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add New Branch
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center">
            <div className="bg-blue-100 p-3 rounded-full">
              <Store className="w-6 h-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-2xl font-bold text-gray-900">
                {branches.length}
              </p>
              <p className="text-gray-600">Total Branches</p>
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
                {activeBranches}
              </p>
              <p className="text-gray-600">Active Branches</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center">
            <div className="bg-yellow-100 p-3 rounded-full">
              <AlertCircle className="w-6 h-6 text-yellow-600" />
            </div>
            <div className="ml-4">
              <p className="text-2xl font-bold text-gray-900">
                {inactiveBranches}
              </p>
              <p className="text-gray-600">Under Maintenance</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center">
            <div className="bg-purple-100 p-3 rounded-full">
              <Package className="w-6 h-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-2xl font-bold text-gray-900">
                {totalShipments}
              </p>
              <p className="text-gray-600">Total Shipments</p>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filter Bar */}
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="w-5 h-5 absolute left-3 top-3 text-gray-400" />
              <input
                type="text"
                placeholder="Search branches..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
              />
            </div>
          </div>

          <div className="flex gap-3">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
            >
              <option value="all">All Branches</option>
              <option value="active">Active</option>
              <option value="maintenance">Maintenance</option>
              <option value="inactive">Inactive</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
            >
              <option value="name">Sort by Name</option>
              <option value="establishedDate">Established Date</option>
              <option value="totalShipments">Number of Shipments</option>
            </select>

            <div className="flex border border-gray-300 rounded-lg">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 ${
                  viewMode === "grid"
                    ? "bg-orange-100 text-orange-600"
                    : "text-gray-600"
                }`}
              >
                <Grid className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 ${
                  viewMode === "list"
                    ? "bg-orange-100 text-orange-600"
                    : "text-gray-600"
                }`}
              >
                <List className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Branches Grid/List */}
      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBranches.map((branch) => (
            <div
              key={branch.id}
              className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      {branch.name}
                    </h3>
                    <p className="text-gray-500 text-sm">
                      Code: {branch.storeCode}
                    </p>
                  </div>
                  <span
                    className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                      branch.status
                    )}`}
                  >
                    {getStatusText(branch.status)}
                  </span>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-gray-600">
                    <MapPin className="w-4 h-4 ml-2" />
                    <span className="text-sm">
                      {branch.address.slice(0, 50)}...
                    </span>
                  </div>
                </div>

                <div className="flex justify-between items-center text-sm text-gray-500 mb-4">
                  <span>{branch.totalShipments} shipments</span>
                  <span>{branch.averageDeliveryTime}</span>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setSelectedBranch(branch);
                      setShowDetailsModal(true);
                    }}
                    className="flex-1 bg-orange-600 text-white py-2 px-3 rounded-lg hover:bg-orange-700 transition-colors flex items-center justify-center gap-2 text-sm"
                  >
                    <Eye className="w-4 h-4" />
                    View Details
                  </button>
                  <button className="p-2 text-gray-600 hover:text-gray-800 border border-gray-300 rounded-lg hover:bg-gray-50">
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="overflow-x-auto">
            <DataTable searchable={false} table={table} />
          </div>
        </div>
      )}

      {filteredBranches.length === 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
          <Store className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No Branches Found
          </h3>
          <p className="text-gray-500">No branches match the search criteria</p>
        </div>
      )}

      {/* Modals */}
      {showAddModal && <AddBranchModal />}
      {showDetailsModal && <BranchDetailsModal />}
      {showEditModal && (
        <EditBranchModal
          isOpen={showEditModal}
          onClose={() => setShowEditModal(false)}
          branch={editingBranch}
          onUpdate={updateBranch}
          getStatusColor={getStatusColor}
          getStatusText={getStatusText}
        />
      )}
    </div>
  );
};

export default BranchesPage;
