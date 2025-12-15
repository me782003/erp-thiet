import {
  MessageCircle,
  Store,
  Camera,
  Send,
  Truck,
  Package,
  User,
  Clock,
  Pin,
  MoreVertical,
  Edit3,
  Trash2,
  Flag,
  Reply,
  Heart,
  CheckCircle,
  AlertTriangle,
  Info,
} from "lucide-react";

import ImageSliderModal from "./ImageSliderModal";
import { useEffect, useRef, useState } from "react";
import { useUser } from "../../context/UserContext";

const ShipmentDetailsModal = ({ selectedShipment, setSelectedShipment, setShowDetailsModal = () => false }) => {
  const [imageSliderOpen, setImageSliderOpen] = useState(false);
  const [currentImages, setCurrentImages] = useState([]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const handleImageError = (e) => {
    e.target.onerror = null; // prevent infinite loop in case fallback fails
    e.target.src =
      "https://i.pinimg.com/736x/09/32/e1/0932e1730b457bd13e508897790ef081.jpg";
  };

  if (!selectedShipment) return null;

  const handleImageClick = (imageKey, imageIndex) => {
    const images = selectedShipment[imageKey];
    if (images && images.length > 0) {
      setCurrentImages(images);
      setCurrentImageIndex(imageIndex);
      setImageSliderOpen(true);
    }
  };

  // Calculate image upload progress
  const imageKeys = [
    "factoryImages",
    "driverPickupImages",
    "driverDeliveryImages",
    "branchReceiveImages",
    "displayImages",
  ];
  const completedCategories = imageKeys.filter(
    (key) => selectedShipment[key] && selectedShipment[key].length > 0
  ).length;
  const progressPercentage = Math.round(
    (completedCategories / imageKeys.length) * 100
  );

  const stages = [
    {
      key: "created",
      label: "Issued from Factory",
      icon: Package,
      status: "completed",
    },
    {
      key: "driverPickup",
      label: "Driver Pickup",
      icon: Truck,
      status: selectedShipment.timestamps.driverPickup
        ? "completed"
        : "pending",
    },
    {
      key: "delivery",
      label: "Delivery to Branch",
      icon: Store,
      status: selectedShipment.timestamps.delivery ? "completed" : "pending",
    },
    {
      key: "branchReceive",
      label: "Branch Receipt",
      icon: CheckCircle,
      status: selectedShipment.timestamps.branchReceive
        ? "completed"
        : "pending",
    },
    {
      key: "display",
      label: "Store Display",
      icon: Store,
      status: selectedShipment.timestamps.display ? "completed" : "pending",
    },
  ];

  return (
    <div onClick={(e) => {
      e.stopPropagation();
      setShowDetailsModal(false);
      setSelectedShipment(null);
    }} className="fixed inset-0 !m-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div onClick={(e) => {
        e.stopPropagation();
      }} className="bg-white rounded-xl shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200 flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-900">
            Shipment Details #{selectedShipment.id}
          </h2>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setSelectedShipment(null);
              setShowDetailsModal(false);
            }}
            className="text-gray-400 hover:text-gray-600"
          >
            ✕
          </button>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Shipment Info */}
            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-medium text-gray-900 mb-3">
                Shipment Information
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Bakery Type:</span>
                  <span className="font-medium">
                    {selectedShipment.bakeryType}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Quantity:</span>
                  <span className="font-medium">
                    {selectedShipment.quantity}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Driver:</span>
                  <span className="font-medium">{selectedShipment.driver}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Branch:</span>
                  <span className="font-medium">{selectedShipment.branch}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Status:</span>
                  <span
                    className={`px-2 py-1 text-xs font-semibold rounded-full ${
                      selectedShipment.status === "Delivered"
                        ? "bg-green-100 text-green-800"
                        : selectedShipment.status === "In Transit"
                        ? "bg-yellow-100 text-yellow-800"
                        : "bg-blue-100 text-blue-800"
                    }`}
                  >
                    {selectedShipment.status}
                  </span>
                </div>
              </div>
            </div>

            {/* Timeline */}
            <div>
              <h3 className="font-medium text-gray-900 mb-3">
                Shipment Stages
              </h3>
              <div className="space-y-4">
                {stages.map((stage, index) => {
                  const Icon = stage.icon;
                  const isCompleted = stage.status === "completed";
                  const timestamp = selectedShipment.timestamps[stage.key];

                  return (
                    <div key={stage.key} className="flex items-start">
                      <div
                        className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                          isCompleted
                            ? "bg-green-100 text-green-600"
                            : "bg-gray-100 text-gray-400"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="ml-3 flex-1">
                        <div className="flex items-center justify-between">
                          <p
                            className={`text-sm font-medium ${
                              isCompleted ? "text-gray-900" : "text-gray-500"
                            }`}
                          >
                            {stage.label}
                          </p>
                          {timestamp && (
                            <span className="text-xs px-2 py-1 rounded bg-gray-100 text-gray-700 font-mono border border-gray-200">
                              {timestamp.toLocaleString("en-US")}
                            </span>
                          )}
                        </div>
                        {isCompleted && (
                          <p className="text-xs text-green-600 mt-1">
                            Completed
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Images Section */}
          <div className="mt-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-medium text-gray-900">Uploaded Images</h3>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">Progress</span>
                <div className="w-32 bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all duration-300 ${
                      progressPercentage === 100
                        ? "bg-green-500"
                        : progressPercentage >= 50
                        ? "bg-orange-500"
                        : "bg-red-500"
                    }`}
                    style={{ width: `${progressPercentage}%` }}
                  ></div>
                </div>
                <span className="text-sm text-gray-600 font-medium">
                  {completedCategories}/{imageKeys.length}
                </span>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {[
                "factoryImages",
                "driverPickupImages",
                "driverDeliveryImages",
                "branchReceiveImages",
                "displayImages",
              ].map((imageKey, index) => (
                <div
                  key={imageKey}
                  className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300"
                >
                  {selectedShipment[imageKey].length > 0 ? (
                    <div
                      className={`grid  gap-2 h-full ${
                        selectedShipment[imageKey].length == 1
                          ? "!grid-cols-1"
                          : selectedShipment[imageKey].length == 2
                          ? "!grid-cols-2"
                          : selectedShipment[imageKey].length == 3
                          ? "!grid-cols-2"
                          : "!grid-cols-2"
                      }`}
                    >
                      {[...selectedShipment[imageKey]]
                        .slice(0, 4)
                        .map((image, index) => (
                          <>
                            <div className="relative group">
                              <img
                                onError={handleImageError}
                                src={image}
                                alt="Shipment Image"
                                key={index}
                                className="w-full h-full rounded-lg object-cover cursor-pointer hover:opacity-80 transition-opacity"
                                onClick={() =>
                                  handleImageClick(imageKey, index)
                                }
                              />
                              {[...selectedShipment[imageKey]].length > 4 &&
                                index === 3 && (
                                  <div
                                    onClick={() =>
                                      handleImageClick(imageKey, index)
                                    }
                                    className="w-full cursor-pointer absolute top-0 left-0 h-full bg-black/50 rounded-lg text-white text-xl flex items-center justify-center"
                                  >
                                    <span className="text-white text-xl font-medium">
                                      +
                                      {[...selectedShipment[imageKey]].length -
                                        4}
                                    </span>
                                  </div>
                                )}
                            </div>
                          </>
                        ))}
                    </div>
                  ) : (
                    <div className="text-center">
                      <Camera className="w-6 h-6 text-gray-400 mx-auto mb-1" />
                      <p className="text-xs text-gray-500">
                        {index === 0 && "Factory Image"}
                        {index === 1 && "Driver Pickup"}
                        {index === 2 && "Driver Delivery"}
                        {index === 3 && "Branch Receipt"}
                        {index === 4 && "Store Display"}
                      </p>
                    </div>
                  )}
                  {/* <div className="text-center">
                    <Camera className="w-6 h-6 text-gray-400 mx-auto mb-1" />
                    <p className="text-xs text-gray-500">
                      {index === 0 && "Factory Image"}
                      {index === 1 && "Driver Pickup"}
                      {index === 2 && "Driver Delivery"}
                      {index === 3 && "Branch Receipt"}
                      {index === 4 && "Store Display"}
                    </p>
                  </div> */}
                </div>
              ))}
            </div>
          </div>

          {/* Comments Section */}
          <EnhancedCommentsSection comments={selectedShipment.comments} />
        </div>
      </div>

      {/* Image Slider Modal */}
      <ImageSliderModal
        images={currentImages}
        isOpen={imageSliderOpen}
        onClose={() => setImageSliderOpen(false)}
        startIndex={currentImageIndex}
      />
    </div>
  );
};

export default ShipmentDetailsModal;

const EnhancedCommentsSection = ({ comments }) => {
  const [newComment, setNewComment] = useState("");
  const [replyingTo, setReplyingTo] = useState(null);
  const [editingComment, setEditingComment] = useState(null);
  const [showDropdown, setShowDropdown] = useState(null);
  const textareaRef = useRef(null);
  const commentsEndRef = useRef(null);

  const { currentUser } = useUser();

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height =
        textareaRef.current.scrollHeight + "px";
    }
  }, [newComment]);

  // Scroll to bottom when new comment is added
  useEffect(() => {
    commentsEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [comments]);

  // Enhanced comment structure with more metadata
  const enhanceComments = (comments) => {
    return comments.map((comment) => ({
      ...comment,
      id: comment.id || Date.now() + Math.random(),
      role: comment.role || getUserRole(comment.user),
      avatar: comment.avatar || getDefaultAvatar(comment.user),
      likes: comment.likes || 0,
      isLiked: comment.isLiked || false,
      isPinned: comment.isPinned || false,
      replies: comment.replies || [],
      status: comment.status || "normal", // normal, important, urgent
      timestamp: comment.timestamp || new Date(),
    }));
  };

  const getUserRole = (username) => {
    if (username?.toLowerCase().includes("driver")) return "driver";
    if (username?.toLowerCase().includes("admin")) return "admin";
    if (username?.toLowerCase().includes("manager")) return "manager";
    return "user";
  };

  const getDefaultAvatar = (username) => {
    const colors = [
      "bg-blue-500",
      "bg-green-500",
      "bg-purple-500",
      "bg-pink-500",
      "bg-indigo-500",
    ];
    const colorIndex = username?.length % colors.length || 0;
    return colors[colorIndex];
  };

  const getRoleColor = (role) => {
    switch (role) {
      case "driver":
        return "bg-orange-100 text-orange-800 border-orange-200";
      case "admin":
        return "bg-red-100 text-red-800 border-red-200";
      case "manager":
        return "bg-purple-100 text-purple-800 border-purple-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "important":
        return <Info className="w-4 h-4 text-blue-500" />;
      case "urgent":
        return <AlertTriangle className="w-4 h-4 text-red-500" />;
      default:
        return null;
    }
  };

  const addComment = () => {
    if (!newComment.trim()) return;

    const comment = {
      id: Date.now(),
      user: currentUser?.name || "Driver",
      role: currentUser?.role || "driver",
      message: newComment.trim(),
      time: new Date().toLocaleTimeString(),
      timestamp: new Date(),
      avatar: getDefaultAvatar(currentUser?.name || "Driver"),
      likes: 0,
      isLiked: false,
      replies: [],
      status: newComment.toLowerCase().includes("urgent")
        ? "urgent"
        : newComment.toLowerCase().includes("important")
        ? "important"
        : "normal",
    };

    if (replyingTo) {
      setComments((prev) =>
        prev.map((c) =>
          c.id === replyingTo
            ? { ...c, replies: [...(c.replies || []), comment] }
            : c
        )
      );
      setReplyingTo(null);
    } else {
      setComments((prev) => [...prev, comment]);
    }

    setNewComment("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      addComment();
    }
  };

  const toggleLike = (commentId) => {
    setComments((prev) =>
      prev.map((comment) => {
        if (comment.id === commentId) {
          return {
            ...comment,
            isLiked: !comment.isLiked,
            likes: comment.isLiked ? comment.likes - 1 : comment.likes + 1,
          };
        }
        return comment;
      })
    );
  };

  const deleteComment = (commentId) => {
    setComments((prev) => prev.filter((comment) => comment.id !== commentId));
    setShowDropdown(null);
  };

  const pinComment = (commentId) => {
    setComments((prev) =>
      prev.map((comment) =>
        comment.id === commentId
          ? { ...comment, isPinned: !comment.isPinned }
          : comment
      )
    );
    setShowDropdown(null);
  };

  const enhancedComments = enhanceComments(comments);
  const sortedComments = [...enhancedComments].sort((a, b) => {
    if (a.isPinned && !b.isPinned) return -1;
    if (!a.isPinned && b.isPinned) return 1;
    return new Date(a.timestamp) - new Date(b.timestamp);
  });

  return (
    <div className="mt-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <MessageCircle className="w-5 h-5 text-gray-600" />
          <h3 className="font-medium text-gray-900">
            Comments ({enhancedComments.length})
          </h3>
        </div>

        {enhancedComments.length > 0 && (
          <div className="text-xs text-gray-500">
            Last activity:{" "}
            {new Date(
              Math.max(...enhancedComments.map((c) => c.timestamp))
            ).toLocaleTimeString()}
          </div>
        )}
      </div>

      {/* Comments List */}
      <div className="space-y-4 max-h-96 overflow-y-auto bg-gray-50 rounded-lg p-4">
        {enhancedComments.length > 0 ? (
          sortedComments.map((comment) => (
            <div
              key={comment.id}
              className={`bg-white rounded-lg p-4 shadow-sm border transition-all duration-200 hover:shadow-md ${
                comment.isPinned
                  ? "border-orange-200 bg-orange-50"
                  : "border-gray-200"
              }`}
            >
              {/* Comment Header */}
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-3">
                  {/* Avatar */}
                  <div
                    className={`w-8 h-8 rounded-full ${comment.avatar} flex items-center justify-center text-white text-sm font-medium`}
                  >
                    {comment.user?.charAt(0)?.toUpperCase() || (
                      <User className="w-4 h-4" />
                    )}
                  </div>

                  {/* User Info */}
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-gray-900 text-sm">
                      {comment.user}
                    </span>
                    <span
                      className={`px-2 py-1 text-xs font-medium rounded-full border ${getRoleColor(
                        comment.role
                      )}`}
                    >
                      {comment.role}
                    </span>
                    {comment.isPinned && (
                      <Pin className="w-3 h-3 text-orange-500 fill-current" />
                    )}
                    {getStatusIcon(comment.status)}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-1">
                  <span className="text-xs text-gray-500 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {comment.time}
                  </span>

                  <div className="relative">
                    <button
                      onClick={() =>
                        setShowDropdown(
                          showDropdown === comment.id ? null : comment.id
                        )
                      }
                      className="p-1 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100"
                    >
                      <MoreVertical className="w-4 h-4" />
                    </button>

                    {/* Dropdown Menu */}
                    {showDropdown === comment.id && (
                      <div className="absolute right-0 top-6 bg-white border border-gray-200 rounded-lg shadow-lg z-10 py-1 min-w-[120px]">
                        <button
                          onClick={() => setReplyingTo(comment.id)}
                          className="w-full text-left px-3 py-2 text-sm hover:bg-gray-50 flex items-center gap-2"
                        >
                          <Reply className="w-3 h-3" />
                          Reply
                        </button>
                        <button
                          onClick={() => pinComment(comment.id)}
                          className="w-full text-left px-3 py-2 text-sm hover:bg-gray-50 flex items-center gap-2"
                        >
                          <Pin className="w-3 h-3" />
                          {comment.isPinned ? "Unpin" : "Pin"}
                        </button>
                        <button
                          onClick={() => setEditingComment(comment.id)}
                          className="w-full text-left px-3 py-2 text-sm hover:bg-gray-50 flex items-center gap-2"
                        >
                          <Edit3 className="w-3 h-3" />
                          Edit
                        </button>
                        <hr className="my-1" />
                        <button
                          onClick={() => deleteComment(comment.id)}
                          className="w-full text-left px-3 py-2 text-sm hover:bg-gray-50 text-red-600 flex items-center gap-2"
                        >
                          <Trash2 className="w-3 h-3" />
                          Delete
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Comment Content */}
              <div className="mb-3">
                <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-wrap">
                  {comment.message}
                </p>
              </div>

              {/* Comment Footer */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => toggleLike(comment.id)}
                    className={`flex items-center gap-1 text-xs transition-colors ${
                      comment.isLiked
                        ? "text-red-500 hover:text-red-600"
                        : "text-gray-500 hover:text-red-500"
                    }`}
                  >
                    <Heart
                      className={`w-3 h-3 ${
                        comment.isLiked ? "fill-current" : ""
                      }`}
                    />
                    {comment.likes > 0 && comment.likes}
                  </button>

                  <button
                    onClick={() => setReplyingTo(comment.id)}
                    className="flex items-center gap-1 text-xs text-gray-500 hover:text-blue-500 transition-colors"
                  >
                    <Reply className="w-3 h-3" />
                    Reply
                  </button>

                  {comment.replies && comment.replies.length > 0 && (
                    <span className="text-xs text-gray-500">
                      {comment.replies.length}{" "}
                      {comment.replies.length === 1 ? "reply" : "replies"}
                    </span>
                  )}
                </div>

                {comment.user === currentUser?.name && (
                  <CheckCircle
                    className="w-4 h-4 text-green-500"
                    title="Your comment"
                  />
                )}
              </div>

              {/* Replies */}
              {comment.replies && comment.replies.length > 0 && (
                <div className="mt-3 pl-4 border-l-2 border-gray-200 space-y-2">
                  {comment.replies.map((reply, index) => (
                    <div key={index} className="bg-gray-50 rounded-lg p-3">
                      <div className="flex items-center gap-2 mb-1">
                        <div
                          className={`w-6 h-6 rounded-full ${
                            reply.avatar || "bg-gray-400"
                          } flex items-center justify-center text-white text-xs`}
                        >
                          {reply.user?.charAt(0)?.toUpperCase()}
                        </div>
                        <span className="font-medium text-xs text-gray-900">
                          {reply.user}
                        </span>
                        <span className="text-xs text-gray-500">
                          {reply.time}
                        </span>
                      </div>
                      <p className="text-xs text-gray-700 ml-8">
                        {reply.message}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="text-center py-8">
            <MessageCircle className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 text-sm">No comments yet</p>
            <p className="text-gray-400 text-xs">
              Be the first to add a comment
            </p>
          </div>
        )}
        <div ref={commentsEndRef} />
      </div>

      {/* Reply Indicator */}
      {replyingTo && (
        <div className="mt-3 p-2 bg-blue-50 border border-blue-200 rounded-lg flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-blue-700">
            <Reply className="w-4 h-4" />
            Replying to {sortedComments.find((c) => c.id === replyingTo)?.user}
          </div>
          <button
            onClick={() => setReplyingTo(null)}
            className="text-blue-500 hover:text-blue-700 text-sm"
          >
            Cancel
          </button>
        </div>
      )}

      {/* Add Comment Form */}
      <div className="mt-4">
        <div className="flex gap-3">
          {/* Current user avatar */}
          <div
            className={`w-8 h-8 rounded-full ${getDefaultAvatar(
              currentUser?.name || "User"
            )} flex items-center justify-center text-white text-sm font-medium flex-shrink-0 mt-1`}
          >
            {currentUser?.name?.charAt(0)?.toUpperCase() || (
              <User className="w-4 h-4" />
            )}
          </div>

          {/* Input area */}
          <div className="flex-1">
            <textarea
              ref={textareaRef}
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={replyingTo ? "Write a reply..." : "Add a comment..."}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm resize-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 min-h-[40px] max-h-[120px]"
              rows="1"
            />

            {/* Comment Tools */}
            <div className="flex items-center justify-between mt-2">
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <span>
                  💡 Tip: Use "urgent" or "important" to highlight your comment
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-500">
                  {newComment.length}/500
                </span>
                <button
                  onClick={addComment}
                  disabled={!newComment.trim() || newComment.length > 500}
                  className="px-4 py-2 bg-orange-600 text-white rounded-lg text-sm hover:bg-orange-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1"
                >
                  <Send className="w-4 h-4" />
                  {replyingTo ? "Reply" : "Comment"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
