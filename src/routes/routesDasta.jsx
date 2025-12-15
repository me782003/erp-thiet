
import StudentDashboard from "../Pages/main/Home";
import EditProfile from "../Pages/main/EditProfile/page";
import ResultPage from "../Pages/main/ResultPage/page";
import RemainingSubjects from "../Pages/main/RemainingSubjects/page";

export const routes = [
  {
    path: "/student",
    component: (
        <StudentDashboard />
    ),
    nameEn: "home",
  },
  {
    path: "/student/edit",  
    component: (
        <EditProfile />
    ),
    nameEn: "edit",
  },
  {
    path: "/student/subjects/noPass",
    component: (
        <RemainingSubjects />
    ),
    nameEn: "edit",
  },
  {
    path: "/student/result",
    component: (
        <ResultPage />
    ),
    nameEn: "edit",
  },
 
  // {
  //   path: "/factory",
  //   component: (
  //     <ProtectedRoute requiredRoles={["factory"]}>
  //       <FactoryDashboard />
  //     </ProtectedRoute>
  //   ),
  //   nameEn: "Factory",
  // },

  // {
  //   path: "/driver-dashboard",
  //   component: (
  //     <ProtectedRoute requiredRoles={["driver"]}>
  //       <DriverDashboard />
  //     </ProtectedRoute>
  //   ),
  //   nameEn: "Driver",
  // },

  // {
  //   path: "/branch-dashboard",
  //   component: (
  //     <ProtectedRoute requiredRoles={["branch"]}>
  //       <BranchDashboard />
  //     </ProtectedRoute>
  //   ),
  //   nameEn: "Branch",
  // },
  // {
  //   path: "/shipments",
  //   component: (
  //     <ProtectedRoute requiredRoles={["superadmin", "factory"]}>
  //       <ShipmentsPage />
  //     </ProtectedRoute>
  //   ),
  //   nameEn: "Shipments",
  // },
  // {
  //   path: "/users",
  //   component: (
  //     <ProtectedRoute requiredRoles={["superadmin"]}>
  //       <UsersPage />
  //     </ProtectedRoute>
  //   ),
  //   nameEn: "Users",
  // },
  // {
  //   path: "/super-admin-dashboard",
  //   component: (
  //     <ProtectedRoute requiredRoles={["superadmin"]}>
  //       <SuperAdminDashboard />
  //     </ProtectedRoute>
  //   ),
  //   nameEn: "Super Admin",
  // },
  // {
  //   path: "/reports",
  //   component: (
  //     <ProtectedRoute requiredRoles={["superadmin", "factory", "branch"]}>
  //       <Reports />
  //     </ProtectedRoute>
  //   ),
  //   nameEn: "Reports",
  // },
  // {
  //   path: "/branches",
  //   component: (
  //     <ProtectedRoute requiredRoles={["superadmin"]}>
  //       <BranchesPage />
  //     </ProtectedRoute>
  //   ),
  //   nameEn: "Branches",
  // },
  // {
  //   path: "/image-upload-test",
  //   component: <ImageUploadTest />,
  //   nameEn: "Image Upload Test",
  // },
  // {
  //   path: "/driver-dashboard",
  //   component: (
  //     <ProtectedRoute requiredRoles={["superadmin", "driver"]}>
  //       <AllDriverShipments />
  //     </ProtectedRoute>
  //   ),
  //   nameEn: "All Driver Shipments",
  // },
  // {
  //   path: "/profile",
  //   component: (
  //     <ProtectedRoute requiredRoles={["superadmin", "factory", "driver", "branch"]}>
  //       <ProfilePage />
  //     </ProtectedRoute>
  //   ),
  //   nameEn: "Profile",
  // },
  
  {
    path: "*",
    component: < StudentDashboard/>,
    nameEn: "/student",
  },
];
