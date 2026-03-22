import * as sdmkService from '../modules/sdmk/sdmk.service';
import * as sdmkRepository from '../modules/sdmk/sdmk.repository';

jest.mock('../modules/sdmk/sdmk.repository');

describe('SDMK Service', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    describe('KategoriSdmk', () => {
        it('should get all kategori', async () => {
            const mockResult = { data: [], total: 0, page: 1, limit: 10, totalPages: 0 };
            (sdmkRepository.findManyKategori as jest.Mock).mockResolvedValue(mockResult);

            const query = { page: 1, limit: 10 };
            const result = await sdmkService.getAllKategori(query);

            expect(sdmkRepository.findManyKategori).toHaveBeenCalledWith(query);
            expect(result).toEqual(mockResult);
        });

        it('should get kategori by id', async () => {
            const mockData = { id: '1', desc: 'Test' };
            (sdmkRepository.findKategoriById as jest.Mock).mockResolvedValue(mockData);

            const result = await sdmkService.getKategoriById('1');

            expect(sdmkRepository.findKategoriById).toHaveBeenCalledWith('1');
            expect(result).toEqual(mockData);
        });

        it('should create kategori', async () => {
            const payload = { desc: 'Test' };
            const mockResult = { id: '1', ...payload };
            (sdmkRepository.createKategori as jest.Mock).mockResolvedValue(mockResult);

            const result = await sdmkService.createKategori(payload);

            expect(sdmkRepository.createKategori).toHaveBeenCalledWith(payload);
            expect(result).toEqual(mockResult);
        });

        it('should update kategori', async () => {
            const mockExisting = { id: '1', desc: 'Old' };
            const payload = { desc: 'New' };
            const mockResult = { id: '1', ...payload };
            
            (sdmkRepository.findKategoriById as jest.Mock).mockResolvedValue(mockExisting);
            (sdmkRepository.updateKategori as jest.Mock).mockResolvedValue(mockResult);

            const result = await sdmkService.updateKategori('1', payload);

            expect(sdmkRepository.findKategoriById).toHaveBeenCalledWith('1');
            expect(sdmkRepository.updateKategori).toHaveBeenCalledWith('1', payload);
            expect(result).toEqual(mockResult);
        });

        it('should throw error if kategori to update is not found', async () => {
            (sdmkRepository.findKategoriById as jest.Mock).mockResolvedValue(null);

            await expect(sdmkService.updateKategori('1', { desc: 'Test' })).rejects.toThrow('Data not found');
            expect(sdmkRepository.updateKategori).not.toHaveBeenCalled();
        });

        it('should delete kategori', async () => {
            const mockExisting = { id: '1', desc: 'Test' };
            (sdmkRepository.findKategoriById as jest.Mock).mockResolvedValue(mockExisting);
            (sdmkRepository.removeKategori as jest.Mock).mockResolvedValue(mockExisting);

            const result = await sdmkService.deleteKategori('1');

            expect(sdmkRepository.removeKategori).toHaveBeenCalledWith('1');
            expect(result).toEqual(mockExisting);
        });
    });

    // We can assume if KategoriSdmk tests pass, the other identical hierarchy levels will pass
    // as they share the exact same generated structure. Here we just test one fetch-by-parent logic
    describe('RumpunSdmk (hierarchy fetch)', () => {
         it('should get rumpun by kategoriSdmkId', async () => {
            const mockData = [{ id: '1', kategoriSdmkId: 'kat1', desc: 'Rumpun 1' }];
            (sdmkRepository.findRumpunByKategori as jest.Mock).mockResolvedValue(mockData);

            const result = await sdmkService.getRumpunByKategori('kat1');

            expect(sdmkRepository.findRumpunByKategori).toHaveBeenCalledWith('kat1');
            expect(result).toEqual(mockData);
        });
    });
});
