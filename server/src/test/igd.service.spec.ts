import { getAllIgd, getIgdById, createIgd, updateIgd, deleteIgd, importFromExcel } from '../modules/register/igd/igd.service';
import * as xlsx from 'xlsx';
import * as igdRepository from '../modules/register/igd/igd.repository';

jest.mock('../modules/register/igd/igd.repository');

describe('IGD Service', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    describe('getAllIgd', () => {
        it('should return paginated result', async () => {
            const mockResult = { data: [], meta: { total: 0, page: 1, limit: 10 } };
            (igdRepository.findMany as jest.Mock).mockResolvedValue(mockResult);

            const query = { page: 1, limit: 10 };
            const result = await getAllIgd(query as any);

            expect(igdRepository.findMany).toHaveBeenCalledWith(query);
            expect(result).toEqual({
                status: 200,
                message: 'Data berhasil diambil',
                data: [],
                total: 0,
                page: 1,
                limit: 10,
            });
        });
    });

    describe('getIgdById', () => {
        it('should return igd data by id', async () => {
            const mockData = { id: '1', namaPasien: 'Test Pasien' };
            (igdRepository.findById as jest.Mock).mockResolvedValue(mockData);

            const result = await getIgdById('1');

            expect(igdRepository.findById).toHaveBeenCalledWith('1');
            expect(result).toEqual(mockData);
        });
    });

    describe('createIgd', () => {
        it('should create new igd data', async () => {
            const payload: any = { 
                namaPasien: 'New Pasien',
                tanggalRencanaRanap: '2023-01-01',
                tanggalRegistrasi: '2023-01-01',
                tanggalPulang: '2023-01-02',
                tanggalLahir: '1990-01-01',
                tanggalRujukanEksternal: '2023-01-01'
            };
            const mockResult = { id: '1', ...payload };

            (igdRepository.create as jest.Mock).mockResolvedValue(mockResult);

            const result = await createIgd(payload);

            expect(igdRepository.create).toHaveBeenCalledWith(expect.objectContaining({
                namaPasien: 'New Pasien',
                tanggalRencanaRanap: new Date('2023-01-01'),
                tanggalRegistrasi: new Date('2023-01-01'),
                tanggalPulang: new Date('2023-01-02'),
                tanggalLahir: new Date('1990-01-01'),
                tanggalRujukanEksternal: new Date('2023-01-01')
            }));
            expect(result).toEqual(mockResult);
        });

        it('should create new igd data without dates', async () => {
            const payload: any = { 
                namaPasien: 'New Pasien'
            };
            const mockResult = { id: '1', ...payload };

            (igdRepository.create as jest.Mock).mockResolvedValue(mockResult);

            const result = await createIgd(payload);

            expect(igdRepository.create).toHaveBeenCalledWith(expect.objectContaining({
                namaPasien: 'New Pasien',
                tanggalRencanaRanap: null,
                tanggalRegistrasi: null,
                tanggalPulang: null,
                tanggalLahir: null,
                tanggalRujukanEksternal: null
            }));
            expect(result).toEqual(mockResult);
        });
    });

    describe('updateIgd', () => {
        it('should throw an error if data is not found', async () => {
            (igdRepository.findById as jest.Mock).mockResolvedValue(null);

            await expect(updateIgd('1', {} as any)).rejects.toThrow('Data not found');
            expect(igdRepository.findById).toHaveBeenCalledWith('1');
            expect(igdRepository.update).not.toHaveBeenCalled();
        });

        it('should update igd data successfully', async () => {
            const existing = { id: '1', namaPasien: 'Old Name' };
            const payload: any = { 
                namaPasien: 'New Name',
                tanggalRencanaRanap: '2023-01-01',
                tanggalRegistrasi: '2023-01-01',
                tanggalPulang: '2023-01-02',
                tanggalLahir: '1990-01-01',
                tanggalRujukanEksternal: '2023-01-01'
            };
            const mockResult = { id: '1', ...payload };

            (igdRepository.findById as jest.Mock).mockResolvedValue(existing);
            (igdRepository.update as jest.Mock).mockResolvedValue(mockResult);

            const result = await updateIgd('1', payload);

            expect(igdRepository.findById).toHaveBeenCalledWith('1');
            expect(igdRepository.update).toHaveBeenCalledWith('1', expect.objectContaining({
                namaPasien: 'New Name',
                tanggalRencanaRanap: new Date('2023-01-01'),
                tanggalRegistrasi: new Date('2023-01-01'),
                tanggalPulang: new Date('2023-01-02'),
                tanggalLahir: new Date('1990-01-01'),
                tanggalRujukanEksternal: new Date('2023-01-01')
            }));
            expect(result).toEqual(mockResult);
        });

        it('should update igd data preserving old dates if not provided', async () => {
            const existing = { 
                id: '1', 
                namaPasien: 'Old Name',
                tanggalLahir: new Date('1990-01-01')
            };
            const payload: any = { 
                namaPasien: 'New Name'
            };
            const mockResult = { id: '1', ...payload };

            (igdRepository.findById as jest.Mock).mockResolvedValue(existing);
            (igdRepository.update as jest.Mock).mockResolvedValue(mockResult);

            const result = await updateIgd('1', payload);

            expect(igdRepository.findById).toHaveBeenCalledWith('1');
            expect(igdRepository.update).toHaveBeenCalledWith('1', expect.objectContaining({
                namaPasien: 'New Name',
                tanggalLahir: new Date('1990-01-01')
            }));
            expect(result).toEqual(mockResult);
        });
    });

    describe('deleteIgd', () => {
        it('should throw an error if data is not found', async () => {
            (igdRepository.findById as jest.Mock).mockResolvedValue(null);

            await expect(deleteIgd('1')).rejects.toThrow('Data not found');
            expect(igdRepository.findById).toHaveBeenCalledWith('1');
            expect(igdRepository.remove).not.toHaveBeenCalled();
        });

        it('should delete igd data successfully', async () => {
            const existing = { id: '1', namaPasien: 'Test' };
            (igdRepository.findById as jest.Mock).mockResolvedValue(existing);
            (igdRepository.remove as jest.Mock).mockResolvedValue(existing);

            const result = await deleteIgd('1');

            expect(igdRepository.findById).toHaveBeenCalledWith('1');
            expect(igdRepository.remove).toHaveBeenCalledWith('1');
            expect(result).toEqual(existing);
        });
    });

    describe('importFromExcel', () => {
        beforeEach(() => {
            jest.spyOn(xlsx, 'read').mockReturnValue({
                SheetNames: ['Sheet1'],
                Sheets: { 'Sheet1': {} }
            } as any);
        });

        it('should create many from excel content', async () => {
            jest.spyOn(xlsx.utils, 'sheet_to_json').mockReturnValue([
                { id: '1', namaPasien: 'Pasien A', umur: 30 },
                { id: '2', namaPasien: 'Pasien B', umur: 40 }
            ]);
            (igdRepository.createMany as jest.Mock).mockResolvedValue({ count: 2 });
            
            const result = await importFromExcel(Buffer.from('dummy'));
            
            expect(igdRepository.createMany).toHaveBeenCalled();
            expect(result).toEqual({ count: 2 });
        });

        it('should return count 0 if no valid data', async () => {
            jest.spyOn(xlsx.utils, 'sheet_to_json').mockReturnValue([
                { invalidField1: 'Value1', invalidField2: 'Value2' }
            ]);
            
            const result = await importFromExcel(Buffer.from('dummy'));
            
            expect(igdRepository.createMany).not.toHaveBeenCalled();
            expect(result).toEqual({ count: 0 });
        });
    });
});
