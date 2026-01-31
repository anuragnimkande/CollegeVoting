const bcrypt = require("bcrypt");
const { mongoose, connectDB } = require("./config/db");
const User = require("./models/User");

const COMMON_PASSWORD = "123456";

const usersData = [
  { name: "Rahul Sharma", collegeId: "12420001", email: "rahul01@vit.edu" },
  { name: "Priya Verma", collegeId: "12420002", email: "priya02@vit.edu" },
  { name: "Amit Patil", collegeId: "12420003", email: "amit03@vit.edu" },
  { name: "Sneha Kulkarni", collegeId: "12420004", email: "sneha04@vit.edu" },
  { name: "Rohit Mehta", collegeId: "12420005", email: "rohit05@vit.edu" },
  { name: "Neha Singh", collegeId: "12420006", email: "neha06@vit.edu" },
  { name: "Karan Malhotra", collegeId: "12420007", email: "karan07@vit.edu" },
  { name: "Pooja Nair", collegeId: "12420008", email: "pooja08@vit.edu" },
  { name: "Arjun Reddy", collegeId: "12420009", email: "arjun09@vit.edu" },
  { name: "Ananya Gupta", collegeId: "12420010", email: "ananya10@vit.edu" },
  { name: "Vikas Jain", collegeId: "12420011", email: "vikas11@vit.edu" },
  { name: "Isha Kapoor", collegeId: "12420012", email: "isha12@vit.edu" },
  { name: "Manish Yadav", collegeId: "12420013", email: "manish13@vit.edu" },
  { name: "Kavita Joshi", collegeId: "12420014", email: "kavita14@vit.edu" },
  { name: "Suresh Rao", collegeId: "12420015", email: "suresh15@vit.edu" },
  { name: "Ritika Chawla", collegeId: "12420016", email: "ritika16@vit.edu" },
  { name: "Nikhil Bansal", collegeId: "12420017", email: "nikhil17@vit.edu" },
  { name: "Ayesha Khan", collegeId: "12420018", email: "ayesha18@vit.edu" },
  { name: "Deepak Mishra", collegeId: "12420019", email: "deepak19@vit.edu" },
  { name: "Swati Deshmukh", collegeId: "12420020", email: "swati20@vit.edu" },
];

const seedUsers = async () => {
  try {
    await connectDB(); // 🔥 WAIT for DB connection

    const users = [];

    for (const user of usersData) {
      const hashedPassword = await bcrypt.hash(COMMON_PASSWORD, 10);

      users.push({
        name: user.name,
        collegeId: user.collegeId,
        email: user.email,
        password: hashedPassword,
        role: "student",
      });
    }

    await User.insertMany(users, { ordered: false });
    console.log("✅ 20 users inserted successfully");
  } catch (error) {
    console.error("❌ Error inserting users:", error.message);
  } finally {
    await mongoose.connection.close(); // ✅ now this works
  }
};

seedUsers();
