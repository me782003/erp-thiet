import { useState, useEffect } from "react";
import users from "../../data/users";
import branches from "../../data/branhces";
import { Camera } from "lucide-react";
import UploadImage from "../../utils/UploadImage";
import MultipleImageUpload from "../../utils/MultipleImageUpload";

const EditShipmentModal = ({
  showEditShipment,
  setShowEditShipment,
  setShipments,
  shipments,
  selectedShipment,
}) => {
  const [formData, setFormData] = useState({
    bakeryType: "",
    quantity: "",
    driver: "",
    branch: "",
    image: null,
    images: [], // For multiple images
  });

  // Pre-fill form data when selectedShipment changes
  useEffect(() => {
    if (selectedShipment) {
      setFormData({
        bakeryType: selectedShipment.bakeryType || "",
        quantity: selectedShipment.quantity || "",
        driver: selectedShipment.driver || "",
        branch: selectedShipment.branch || "",
        image: selectedShipment.factoryImage || null,
        images: selectedShipment.images || [],
      });
    }
  }, [selectedShipment]);

  return (
    <div className=" !m-0 fixed  !p-10 inset-0 top-0 bottom-0 left-0 right-0 bg-black bg-opacity-50 flex items-center justify-center z-50 ">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md max-h-[95vh] overflow-y-auto custom-scrollbar">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">Edit Shipment</h2>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Bakery Type
            </label>
            <input
              type="text"
              value={formData.bakeryType}
              onChange={(e) =>
                setFormData({ ...formData, bakeryType: e.target.value })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              placeholder="e.g. White Bread"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Quantity
            </label>
            <input
              type="number"
              value={formData.quantity}
              onChange={(e) =>
                setFormData({ ...formData, quantity: e.target.value })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Driver
            </label>
            <select
              value={formData.driver}
              onChange={(e) =>
                setFormData({ ...formData, driver: e.target.value })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
            >
              <option value="">Select Driver</option>
              {users
                .filter((u) => u.role === "driver")
                .map((driver) => (
                  <option key={driver.id} value={driver.name}>
                    {driver.name}
                  </option>
                ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Branch
            </label>
            <select
              value={formData.branch}
              onChange={(e) =>
                setFormData({ ...formData, branch: e.target.value })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
            >
              <option value="">Select Branch</option>
              {branches.map((branch) => (
                <option key={branch} value={branch}>
                  {branch}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Product Image URL
            </label>
            <input
              type="url"
              value={formData.image || ""}
              onChange={(e) =>
                setFormData({ ...formData, image: e.target.value })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              placeholder="https://example.com/image.jpg"
            />
            {formData.image && (
              <div className="mt-2">
                <img
                  src={formData.image}
                  alt="Product preview"
                  className="w-20 h-20 object-cover rounded border"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              </div>
            )}
          </div>
          
          <div className="space-y-4">
            {/* <div>
              <h3 className="text-sm font-medium text-gray-700 mb-2">Single Image Upload</h3>
              <UploadImage 
                onImageUpload={(file, previewUrl) => {
                  setFormData({ ...formData, image: previewUrl });
                }}
                label="Product Image"
                placeholder="Upload single product image"
              />
            </div> */}
            
            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-2">Multiple Images Upload</h3>
              <MultipleImageUpload 
                onImagesUpload={(images) => {
                  setFormData({ ...formData, images });
                }}
                label="Product Images"
                placeholder="Upload multiple product images"
                maxImages={5}
              />
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-gray-200 flex gap-3">
          <button
            onClick={() => setShowEditShipment(false)}
            className="flex-1 px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              const updatedShipments = shipments.map((shipment) =>
                shipment.id === selectedShipment.id
                  ? {
                      ...shipment,
                      ...formData,
                      quantity: parseInt(formData.quantity),
                    }
                  : shipment
              );
              setShipments(updatedShipments);
              setShowEditShipment(false);
            }}
            className="flex-1 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
          >
            Update Shipment
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditShipmentModal;
