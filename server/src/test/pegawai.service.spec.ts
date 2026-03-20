import { getAllPegawai, getPegawaiById, createPegawai, updatePegawai, deletePegawai } from '../modules/hris/pegawai/pegawai.service';
import * as pegawaiRepository from '../modules/hris/pegawai/pegawai.repository';

// Mock the entire repository to test in isolation
jest.mock('../modules/hris/pegawai/pegawai.repository');

describe('Pegawai Service', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('getAllPegawai', () => {
    it('should return paginated result', async () => {
      const mockResult = { data: [], total: 0, page: 1, limit: 10, totalPages: 0 };
      (pegawaiRepository.findMany as jest.Mock).mockResolvedValue(mockResult);

      const query = { page: 1, limit: 10 };
      const result = await getAllPegawai(query);

      expect(pegawaiRepository.findMany).toHaveBeenCalledWith(query);
      expect(result).toEqual(mockResult);
    });
  });

  describe('getPegawaiById', () => {
    it('should return a pegawai by id', async () => {
      const mockPegawai = { id: '1', namaLengkap: 'Test User' };
      (pegawaiRepository.findById as jest.Mock).mockResolvedValue(mockPegawai);

      const result = await getPegawaiById('1');

      expect(pegawaiRepository.findById).toHaveBeenCalledWith('1');
      expect(result).toEqual(mockPegawai);
    });
  });

  describe('createPegawai', () => {
    it('should create a new pegawai with parsed date', async () => {
      const payload: any = { namaLengkap: 'Test', tanggalLahir: '1990-01-01' };
      const parsedData = { ...payload, tanggalLahir: new Date('1990-01-01') };
      const mockResult = { id: '1', ...parsedData };

      (pegawaiRepository.create as jest.Mock).mockResolvedValue(mockResult);

      const result = await createPegawai(payload);

      expect(pegawaiRepository.create).toHaveBeenCalledWith(parsedData);
      expect(result).toEqual(mockResult);
    });
  });

  describe('updatePegawai', () => {
    it('should throw an error if data is not found', async () => {
      (pegawaiRepository.findById as jest.Mock).mockResolvedValue(null);

      await expect(updatePegawai('1', {} as any)).rejects.toThrow('Data not found');
      expect(pegawaiRepository.findById).toHaveBeenCalledWith('1');
      expect(pegawaiRepository.update).not.toHaveBeenCalled();
    });

    it('should update pegawai with new data and parsed date', async () => {
      const existing = { id: '1', namaLengkap: 'Old Name' };
      const payload: any = { namaLengkap: 'New Name', tanggalLahir: '1990-01-01' };
      const parsedData = { ...payload, tanggalLahir: new Date('1990-01-01') };
      const mockResult = { id: '1', ...parsedData };

      (pegawaiRepository.findById as jest.Mock).mockResolvedValue(existing);
      (pegawaiRepository.update as jest.Mock).mockResolvedValue(mockResult);

      const result = await updatePegawai('1', payload);

      expect(pegawaiRepository.findById).toHaveBeenCalledWith('1');
      expect(pegawaiRepository.update).toHaveBeenCalledWith('1', parsedData);
      expect(result).toEqual(mockResult);
    });

    it('should update pegawai without updating date if tanggalLahir is not provided', async () => {
      const existing = { id: '1', namaLengkap: 'Old Name', tanggalLahir: new Date() };
      const payload: any = { namaLengkap: 'New Name' };
      const mockResult = { ...existing, ...payload };

      (pegawaiRepository.findById as jest.Mock).mockResolvedValue(existing);
      (pegawaiRepository.update as jest.Mock).mockResolvedValue(mockResult);

      const result = await updatePegawai('1', payload);

      expect(pegawaiRepository.findById).toHaveBeenCalledWith('1');
      expect(pegawaiRepository.update).toHaveBeenCalledWith('1', payload);
      expect(result).toEqual(mockResult);
    });
  });

  describe('deletePegawai', () => {
    it('should throw an error if data is not found', async () => {
      (pegawaiRepository.findById as jest.Mock).mockResolvedValue(null);

      await expect(deletePegawai('1')).rejects.toThrow('Data not found');
      expect(pegawaiRepository.findById).toHaveBeenCalledWith('1');
      expect(pegawaiRepository.remove).not.toHaveBeenCalled();
    });

    it('should delete pegawai successfully', async () => {
      const existing = { id: '1', namaLengkap: 'User' };
      (pegawaiRepository.findById as jest.Mock).mockResolvedValue(existing);
      (pegawaiRepository.remove as jest.Mock).mockResolvedValue(existing);

      const result = await deletePegawai('1');

      expect(pegawaiRepository.findById).toHaveBeenCalledWith('1');
      expect(pegawaiRepository.remove).toHaveBeenCalledWith('1');
      expect(result).toEqual(existing);
    });
  });
});
