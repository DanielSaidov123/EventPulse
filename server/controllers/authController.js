import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { getUsersCollection } from "../config/db.js";

export const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    const users = getUsersCollection();

    const existingUser = await users.findOne({ email });

    if (existingUser) {
      return res.status(400).json({ message: "האימייל כבר תפוס" });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const newUser = {
      name,
      email,
      password: hashedPassword,
      role: role || "user",
      createdAt: new Date(),
    };

    const result = await users.insertOne(newUser);

    const token = jwt.sign(
      { id: result.insertedId, role: newUser.role },
      process.env.ACCESS_TOKEN_SECRET,
      { expiresIn: "1h" },
    );

    res.status(201).json({
      message: "נרשמת בהצלחה!",
      token,
      user: { name, email, role: newUser.role },
    });
  } catch (error) {
    res.status(500).json({ message: "שגיאת שרת", error: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const {email ,password} = req.body;

    const users = getUsersCollection()

    const user = await users.findOne({email})

    if(!user){
        return res.status(401).json({ message: "אימייל או סיסמה שגויים" })
     };

     const compere = await bcrypt.compare(password,user.password)

     if(!compere){
        return res.status(401).json({ message: "אימייל או סיסמה שגויים" })
      };

    const accessToken = jwt.sign(
      { id: user._id, role: user.role },
      process.env.ACCESS_TOKEN_SECRET,
      { expiresIn: '15m' }
    );

    const refreshToken = jwt.sign(
      { id: user._id },
      process.env.REFRESH_TOKEN_SECRET,
      { expiresIn: '7d' }
    );


  res.cookie('refreshToken', refreshToken, {
      httpOnly: true, // הפרונטאנד (JS) לא יכול לגשת לזה - מונע גניבה
      secure: process.env.NODE_ENV === 'production', // רק ב-HTTPS
      sameSite: 'Strict',
      maxAge: 7 * 24 * 60 * 60 * 1000 // 7 ימים
    });

    res.json({
      message: "התחברת בהצלחה",
      accessToken,
      user: { id: user._id, name: user.name, role: user.role }
    });

  } catch (error) {
    res.status(500).json({ message: "שגיאה בהתחברות", error: error.message });
  }
};
