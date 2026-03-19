import { Request, Response } from 'express';
import prisma from '../../core/prisma';
import { comparePassword } from '../../shared/utils/password';
import { generateToken } from '../../shared/utils/jwt';

export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
       res.status(400).json({ message: 'Username and password are required' });
       return;
    }

    const user = await prisma.user.findUnique({
      where: { username },
      include: { pegawai: true }
    });

    if (!user) {
       res.status(401).json({ message: 'Invalid username or password' });
       return;
    }

    const isMatch = await comparePassword(password, user.password);

    if (!isMatch) {
       res.status(401).json({ message: 'Invalid username or password' });
       return;
    }

    // Generate token
    const tokenPayload = {
      id: user.id,
      username: user.username,
      pegawaiId: user.pegawaiId
    };

    const token = generateToken(tokenPayload);

    res.status(200).json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        username: user.username,
        pegawaiId: user.pegawaiId,
        namaLengkap: user.pegawai?.namaLengkap
      }
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};
