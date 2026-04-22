import User from '../models/User.js';

export const authMiddleware = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Token tidak ditemukan',
      });
    }

    const decoded = User.verifyToken(token);

    if (!decoded) {
      return res.status(401).json({
        success: false,
        message: 'Token tidak valid',
      });
    }

    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({
      success: false,
      message: 'Autentikasi gagal',
    });
  }
};

export const adminOnly = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      message: 'Akses ditolak - hanya admin yang dapat mengakses',
    });
  }
  next();
};

export default { authMiddleware, adminOnly };
