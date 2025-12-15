import {
  Table,
  Tag as AntdTag,
  Button,
  Space,
  Popconfirm,
  Input,
  Select,
  DatePicker,
  Row,
  Col,
  Card,
} from "antd";
import {
  Eye,
  Edit,
  Trash2,
  Search,
  Filter,
  X,
  Hash,
  Image,
  Package,
  Hash as NumberIcon,
  User,
  Building,
  Tag,
  Calendar,
  Settings,
  Search as SearchIcon,
  Filter as FilterIcon,
  Calendar as CalendarIcon,
  Clock,
  AlertTriangle,
} from "lucide-react";
import {
  SearchOutlined,
  FilterOutlined,
  ClearOutlined,
} from "@ant-design/icons";
import { useState, useMemo } from "react";
import AddShipmentModal from "../../../Components/Modals/AddNewShipment";
import EditShipmentModal from "../../../Components/Modals/EditShipment";
import { useUser } from "../../../context/UserContext";
import DataTable, {
  getColumnDateProps,
  getColumnFiltersProps,
  getColumnNumberRange,
  getColumnSearchProps,
} from "./../../../utils/DataTable";
import TableImage from "../../../utils/TableImage";
import dayjs from "dayjs";
import { formatDate } from "../../../lib/formateDate";

const { RangePicker } = DatePicker;

const FactoryShipList = ({ setSelectedShipment, shipments, setShipments }) => {
  const { currentUser, setUser, clearUser, isLoggedIn, hasRole } = useUser();
  const [showEditShipment, setShowEditShipment] = useState(false);
  const [selectedShipmentForEdit, setSelectedShipmentForEdit] = useState(null);

  // Filter states
  const [filters, setFilters] = useState({
    search: "",
    status: [],
    dateRange: null,
    driver: [],
    branch: [],
  });
  const [showFilters, setShowFilters] = useState(false);

  // Get unique values for filter options
  const uniqueDrivers = useMemo(() => {
    const drivers = [...new Set(shipments.map((s) => s.driver))];
    return drivers.sort();
  }, [shipments]);

  const uniqueBranches = useMemo(() => {
    const branches = [...new Set(shipments.map((s) => s.branch))];
    return branches.sort();
  }, [shipments]);

  // Filter shipments based on current filters
  const filteredShipments = useMemo(() => {
    return shipments.filter((shipment) => {
      // Search filter (not used 😁😅)
      if (filters.search) {
        const searchTerm = filters.search.toLowerCase();
        const matchesSearch =
          shipment.bakeryType.toLowerCase().includes(searchTerm) ||
          shipment.driver.toLowerCase().includes(searchTerm) ||
          shipment.branch.toLowerCase().includes(searchTerm) ||
          shipment.id.toString().includes(searchTerm);
        if (!matchesSearch) return false;
      }

      // Status filter (multi-select)
      if (
        filters.status.length > 0 &&
        !filters.status.includes(shipment.status)
      ) {
        return false;
      }

      // Driver filter (multi-select)
      if (
        filters.driver.length > 0 &&
        !filters.driver.includes(shipment.driver)
      ) {
        return false;
      }

      // Branch filter (multi-select)
      if (
        filters.branch.length > 0 &&
        !filters.branch.includes(shipment.branch)
      ) {
        return false;
      }

      // Date range filter
      if (filters.dateRange && filters.dateRange.length === 2) {
        const shipmentDate = dayjs(shipment.timestamps.created);
        const startDate = filters.dateRange[0];
        const endDate = filters.dateRange[1];

        if (startDate && shipmentDate.isBefore(startDate, "day")) return false;
        if (endDate && shipmentDate.isAfter(endDate, "day")) return false;
      }

      return true;
    });
  }, [shipments, filters]);

  // Reset filters
  const resetFilters = () => {
    setFilters({
      search: "",
      status: [],
      dateRange: null,
      driver: [],
      branch: [],
    });
  };

  // Update filter
  const updateFilter = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const columns = [
    {
      title: (
        <div className="flex items-center gap-2">
          <Hash className="w-4 h-4 text-gray-600" />
          <span>ID</span>
        </div>
      ),
      dataIndex: "id",
      key: "id",
      fixed: true,
      render: (id) => (
        <div className="flex items-center gap-2">
          <Hash className="w-4 h-4 text-gray-600" />
          <span>{id}</span>
        </div>
      ),
      sorter: (a, b) => a.id - b.id,
      ...getColumnNumberRange("id"),
    },
    {
      title: (
        <div className="flex items-center gap-2">
          <Image className="w-4 h-4 text-gray-600" />
          <span>Factory Image</span>
        </div>
      ),
      dataIndex: "image",
      key: "image",
      render: (image) => <TableImage src={image} />,
    },
    {
      title: (
        <div className="flex items-center gap-2">
          <Package className="w-4 h-4 text-gray-600" />
          <span>Bakery Type</span>
        </div>
      ),
      dataIndex: "bakeryType",
      key: "bakeryType",
      sorter: (a, b) => a.bakeryType.localeCompare(b.bakeryType),
      ...getColumnSearchProps("bakeryType"),
    },
    {
      title: (
        <div className="flex items-center gap-2">
          <NumberIcon className="w-4 h-4 text-gray-600" />
          <span>Quantity</span>
        </div>
      ),
      dataIndex: "quantity",
      key: "quantity",
      ...getColumnNumberRange("quantity"),
      sorter: (a, b) => a.quantity - b.quantity,
    },
    {
      title: (
        <div className="flex items-center gap-2">
          <User className="w-4 h-4 text-gray-600" />
          <span>Driver</span>
        </div>
      ),
      dataIndex: "driver",
      key: "driver",
      sorter: (a, b) => a.driver.localeCompare(b.driver),
      ...getColumnSearchProps("driver"),
    },
    {
      title: (
        <div className="flex items-center gap-2">
          <Building className="w-4 h-4 text-gray-600" />
          <span>Branch</span>
        </div>
      ),
      dataIndex: "branch",
      key: "branch",
      sorter: (a, b) => a.branch.localeCompare(b.branch),
      ...getColumnSearchProps("branch"),
    },
    {
      title: (
        <div className="flex items-center gap-2">
          <AntdTag className="w-4 h-4 text-gray-600" />
          <span>Status</span>
        </div>
      ),
      dataIndex: "status",
      key: "status",
      render: (status) => {
        let color = "blue";
        if (status === "Delivered") color = "green";
        else if (status === "In Transit") color = "gold";

        return <AntdTag color={color}>{status}</AntdTag>;
      },
      ...getColumnFiltersProps("status", [
        {
          text: "Delivered",
          value: "Delivered",
        },
        {
          text: "In Transit",
          value: "In Transit",
        },
        {
          text: "Pending",
          value: "Pending",
        },
        {
          text: "Cancelled",
          value: "Cancelled",
        },
      ]),
    },
    {
      title: (
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-gray-600" />
          <span>24h Progress</span>
        </div>
      ),
      dataIndex: "expiryProgress",
      key: "expiryProgress",
      render: (_, record) => {
        const now = new Date();
        const createdTime = new Date(record.timestamps.created);
        const expiryTime = new Date(
          createdTime.getTime() + 24 * 60 * 60 * 1000
        ); // 24 hours later

        const totalTime = 24 * 60 * 60 * 1000; // 24 hours in milliseconds
        const elapsedTime = now.getTime() - createdTime.getTime();
        const remainingTime = expiryTime.getTime() - now.getTime();

        const progressPercentage = Math.min(
          (elapsedTime / totalTime) * 100,
          100
        );
        const isExpired = remainingTime <= 0;
        const isNearExpiry = remainingTime <= 2 * 60 * 60 * 1000; // 2 hours remaining

        const formatTime = (ms) => {
          const hours = Math.floor(ms / (1000 * 60 * 60));
          const minutes = Math.floor((ms % (1000 * 60 * 60)) / (1000 * 60));
          return `${hours}h ${minutes}m`;
        };

        return (
          <div className="w-full">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-gray-600">
                {isExpired ? "Expired" : `${formatTime(remainingTime)} left`}
              </span>
              <div className="flex items-center gap-1">
                {isExpired && (
                  <AlertTriangle className="w-3 h-3 text-red-500" />
                )}
                {isNearExpiry && !isExpired && (
                  <Clock className="w-3 h-3 text-orange-500" />
                )}
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all duration-300 ${
                  isExpired
                    ? "bg-red-500"
                    : isNearExpiry
                    ? "bg-orange-500"
                    : progressPercentage > 50
                    ? "bg-yellow-500"
                    : "bg-green-500"
                }`}
                style={{ width: `${Math.min(progressPercentage, 100)}%` }}
              />
            </div>
            <div className="text-xs text-gray-500 mt-1">
              {Math.round(progressPercentage)}% elapsed
            </div>
          </div>
        );
      },
    },
    {
      title: (
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-gray-600" />
          <span>Created At</span>
        </div>
      ),
      dataIndex: "createdAt",
      key: "createdAt",
      render: (text, record) => {
        return (
          <div className="flex flex-col gap-2">
            <div className="">
              {formatDate(record.timestamps.created).split("at")[0]}
            </div>
            <div className="text-xs text-gray-500 ">
              {formatDate(record.timestamps.created).split("at")[1]}
            </div>
          </div>
        );
      },
      ...getColumnDateProps("createdAt"),
    },
    {
      title: (
        <div className="flex items-center gap-2">
          <Settings className="w-4 h-4 text-gray-600" />
          <span>Actions</span>
        </div>
      ),
      key: "actions",
      render: (_, record) => (
        <Space size="middle">
          <Button
            onClick={() => setSelectedShipment(record)}
            className="text-blue-600 hover:text-blue-700"
            color="blue"
          >
            <Eye className="w-4 h-4" />
          </Button>
          {["superadmin", "factory"].includes(currentUser?.role) && (
            <>
              <Button
                color="blue"
                onClick={() => {
                  setSelectedShipmentForEdit(record);
                  setShowEditShipment(true);
                }}
                className="text-blue-600 hover:text-blue-700"
              >
                <Edit className="w-4 h-4" />
              </Button>

              <Popconfirm
                title="Delete the shipment"
                description="Are you sure to delete this shipment?"
                onConfirm={() => {
                  setShipments(shipments.filter((s) => s.id !== record.id));
                }}
                onCancel={() => {}}
                okText="Delete"
                okButtonProps={{
                  danger: true,
                }}
                cancelText="No"
              >
                <Button danger>
                  <Trash2 className="w-4 h-4" />
                </Button>
              </Popconfirm>
            </>
          )}
        </Space>
      ),
    },
  ];
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200">
      <div className="p-6">
        <div className="space-y-4">
          {/* Filter Section */}
          <Card>
            {/* Filter Controls */}
            <div className="">
              <Row gutter={[16, 16]}>
                {/* Status Filter */}
                <Col xs={24} sm={12} md={8} lg={6}>
                  <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                      <Tag className="w-4 h-4 text-gray-600" />
                      <span>Status</span>
                    </label>
                    <Select
                      size="large"
                      mode="multiple"
                      placeholder="Select status"
                      value={filters.status}
                      onChange={(value) => updateFilter("status", value)}
                      style={{ width: "100%" }}
                      allowClear
                      options={[
                        { label: "Pending Pickup", value: "Pending Pickup" },
                        { label: "In Transit", value: "In Transit" },
                        { label: "Delivered", value: "Delivered" },
                        { label: "Cancelled", value: "Cancelled" },
                      ]}
                    />
                  </div>
                </Col>

                {/* Driver Filter */}
                <Col xs={24} sm={12} md={8} lg={6}>
                  <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                      <User className="w-4 h-4 text-gray-600" />
                      <span>Driver</span>
                    </label>
                    <Select
                      mode="multiple"
                      size="large"
                      placeholder="Select drivers"
                      value={filters.driver}
                      onChange={(value) => updateFilter("driver", value)}
                      style={{ width: "100%" }}
                      allowClear
                      options={uniqueDrivers.map((driver) => ({
                        label: driver,
                        value: driver,
                      }))}
                    />
                  </div>
                </Col>

                {/* Branch Filter */}
                <Col xs={24} sm={12} md={8} lg={6}>
                  <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                      <Building className="w-4 h-4 text-gray-600" />
                      <span>Branch</span>
                    </label>
                    <Select
                      mode="multiple"
                      size="large"
                      placeholder="Select branches"
                      value={filters.branch}
                      onChange={(value) => updateFilter("branch", value)}
                      style={{ width: "100%" }}
                      allowClear
                      options={uniqueBranches.map((branch) => ({
                        label: branch,
                        value: branch,
                      }))}
                    />
                  </div>
                </Col>

                {/* Date Range Filter */}
                <Col xs={24} sm={12} md={8} lg={6}>
                  <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                      <CalendarIcon className="w-4 h-4 text-gray-600" />
                      <span>Date Range</span>
                    </label>
                    <RangePicker
                      value={filters.dateRange}
                      onChange={(dates) => updateFilter("dateRange", dates)}
                      style={{ width: "100%" }}
                      placeholder={["Start Date", "End Date"]}
                    />
                  </div>
                </Col>
              </Row>
            </div>
          </Card>

          {/* Data Table */}
          <div className="overflow-x-auto">
            <DataTable
              searchPlaceholder={"Search Shipment"}
              onAddClick={() => console.log("add shipment")}
              table={{
                header: columns,
                rows: filteredShipments,
              }}
            />
          </div>

          {showEditShipment && (
            <EditShipmentModal
              showEditShipment={showEditShipment}
              setShowEditShipment={setShowEditShipment}
              setShipments={setShipments}
              shipments={shipments}
              selectedShipment={selectedShipmentForEdit}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default FactoryShipList;
