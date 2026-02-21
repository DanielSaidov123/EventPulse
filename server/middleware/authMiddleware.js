import jwt from 'jsonwebtoken';

export const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];

      const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);

      req.user = {
        id: decoded.id,
        role: decoded.role
      };

      next();  
    } catch (error) {
      return res.status(401).json({ message: 'הטוקן לא תקין או פג תוקף' });
    }
  }

  if (!token) {
    return res.status(401).json({ message: 'אין הרשאה, חסר טוקן' });
  }
};

export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ 
        message: `תפקיד ${req.user.role} אינו מורשה לבצע פעולה זו` 
      });
    }
    next();
  };
};
