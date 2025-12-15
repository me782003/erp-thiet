const users = [
  {
    id: 1,
    name: "Ahmed Mohamed",
    role: "driver",
    branch: null,
    email: "ahmed.mohamed@bakeryco.com",
    password: "Ahmed@123", // dev only; hash in production
    created_at: new Date("2024-12-15T09:15:00"),
    updated_at: new Date("2025-08-21T13:45:00"),
    status: "active",
  },
  {
    id: 2,
    name: "Fatima Ali",
    role: "branch",
    branch: "Maadi Branch",
    email: "fatima.ali@bakeryco.com",
    password: "Fatima@123", // dev only; hash in production
    created_at: new Date("2024-11-02T12:00:00"),
    updated_at: new Date("2025-04-29T10:20:00"),
    status: "active",
  },
  {
    id: 3,
    name: "Mahmoud Hassan",
    role: "factory",
    branch: null,
    email: "mahmoud.hassan@bakeryco.com",
    password: "Mahmoud@123", // dev only; hash in production
    created_at: new Date("2025-01-10T08:30:00"),
    updated_at: new Date("2025-05-05T16:10:00"),
    status: "inactive",
  },
];

export default users;
