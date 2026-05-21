import prisma from "../db/pool.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// 💡 Ensure "export const login" is explicitly written here
export const login = async (req, res) => {
  const { username, password } = req.body;

  try {
    // Look up user by unique username column
    const user = await prisma.user.findUnique({
      where: { username },
    });

    if (!user) {
      return res.status(401).json({ error: "Invalid username or password" });
    }

    // Safely compare the submitted password with the hashed password in DB
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ error: "Invalid username or password" });
    }

    // Verify they hold the ADMIN role for dashboard authorization
    if (user.role !== "ADMIN") {
      return res.status(403).json({ error: "Access denied. Admins only." });
    }

    // Generate a secure authorization token
    const token = jwt.sign(
      { userId: user.id, username: user.username, role: user.role },
      process.env.JWT_SECRET || "fallback_secret_key",
      { expiresIn: "24h" },
    );

    // Send everything back to your script.js client
    res.json({
      message: "Login successful",
      token,
      user: { id: user.id, username: user.username, role: user.role },
    });
  } catch (error) {
    console.error("❌ Login Controller Error:", error);
    res.status(500).json({ error: "An error occurred during login" });
  }
};

// 💡 Ensure "export const register" is explicitly written here
export const register = async (req, res) => {
  const { username, email, password, role } = req.body;

  if (!username || !email || !password) {
    return res
      .status(400)
      .json({ error: "Username, email, and password are required" });
  }

  try {
    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [{ username }, { email }],
      },
    });

    if (existingUser) {
      return res
        .status(409)
        .json({ error: "Username or email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await prisma.user.create({
      data: {
        username,
        email,
        password: hashedPassword,
        role: role === "ADMIN" ? "ADMIN" : "USER",
      },
      select: {
        id: true,
        username: true,
        email: true,
        role: true,
      },
    });

    res.status(201).json({
      message: "New user registered successfully",
      user: newUser,
    });
  } catch (error) {
    console.error("❌ Registration Controller Error:", error);
    res.status(500).json({ error: "An error occurred during registration" });
  }
};
