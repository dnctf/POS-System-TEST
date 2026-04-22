import { asyncHandler } from '../middleware/errorHandler.js';
import User from '../models/User.js';

export const login = asyncHandler(async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({
      success: false,
      message: 'Username dan password harus diisi',
    });
  }

  const user = await User.getByUsername(username);

  if (!user) {
    return res.status(401).json({
      success: false,
      message: 'Username atau password salah',
    });
  }

  const passwordMatch = await User.verifyPassword(password, user.password);

  if (!passwordMatch) {
    return res.status(401).json({
      success: false,
      message: 'Username atau password salah',
    });
  }

  if (user.status !== 'active') {
    return res.status(403).json({
      success: false,
      message: 'Akun Anda tidak aktif',
    });
  }

  const token = User.generateToken(user.id, user.username, user.role);

  res.json({
    success: true,
    message: 'Login berhasil',
    token,
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      fullName: user.full_name,
      role: user.role,
    },
  });
});

export const getCurrentUser = asyncHandler(async (req, res) => {
  const user = await User.getById(req.user.userId);

  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'User tidak ditemukan',
    });
  }

  res.json({
    success: true,
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      fullName: user.full_name,
      role: user.role,
      status: user.status,
    },
  });
});

export default { login, getCurrentUser };
