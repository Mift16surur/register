import { getMasterData, getMasterDataById, createMasterData, updateMasterData, deleteMasterData } from '../modules/master/master.service';
import * as masterRepository from '../modules/master/master.repository';

jest.mock('../modules/master/master.repository');

describe('Master Service', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    describe('getMasterData', () => {
        it('should return paginated result', async () => {
            const mockResult = { data: [], total: 0, page: 1, limit: 10, totalPages: 0 };
            (masterRepository.findMany as jest.Mock).mockResolvedValue(mockResult);

            const query = { page: 1, limit: 10 };
            const modelName = 'masterJabatan';
            const result = await getMasterData(modelName, query);

            expect(masterRepository.findMany).toHaveBeenCalledWith(modelName, query);
            expect(result).toEqual(mockResult);
        });
    });

    describe('getMasterDataById', () => {
        it('should return master data by id', async () => {
            const mockData = { id: '1', name: 'Test Master' };
            const modelName = 'masterJabatan';
            (masterRepository.findById as jest.Mock).mockResolvedValue(mockData);

            const result = await getMasterDataById(modelName, '1');

            expect(masterRepository.findById).toHaveBeenCalledWith(modelName, '1');
            expect(result).toEqual(mockData);
        });
    });

    describe('createMasterData', () => {
        it('should create new master data', async () => {
            const payload: any = { name: 'New Master' };
            const mockResult = { id: '1', ...payload };
            const modelName = 'masterJabatan';

            (masterRepository.create as jest.Mock).mockResolvedValue(mockResult);

            const result = await createMasterData(modelName, payload);

            expect(masterRepository.create).toHaveBeenCalledWith(modelName, payload);
            expect(result).toEqual(mockResult);
        });
    });

    describe('updateMasterData', () => {
        it('should throw an error if data is not found', async () => {
            const modelName = 'masterJabatan';
            (masterRepository.findById as jest.Mock).mockResolvedValue(null);

            await expect(updateMasterData(modelName, '1', {} as any)).rejects.toThrow('Data not found');
            expect(masterRepository.findById).toHaveBeenCalledWith(modelName, '1');
            expect(masterRepository.update).not.toHaveBeenCalled();
        });

        it('should update master data successfully', async () => {
            const existing = { id: '1', name: 'Old Name' };
            const payload: any = { name: 'New Name' };
            const mockResult = { id: '1', ...payload };
            const modelName = 'masterJabatan';

            (masterRepository.findById as jest.Mock).mockResolvedValue(existing);
            (masterRepository.update as jest.Mock).mockResolvedValue(mockResult);

            const result = await updateMasterData(modelName, '1', payload);

            expect(masterRepository.findById).toHaveBeenCalledWith(modelName, '1');
            expect(masterRepository.update).toHaveBeenCalledWith(modelName, '1', payload);
            expect(result).toEqual(mockResult);
        });
    });

    describe('deleteMasterData', () => {
        it('should throw an error if data is not found', async () => {
            const modelName = 'masterJabatan';
            (masterRepository.findById as jest.Mock).mockResolvedValue(null);

            await expect(deleteMasterData(modelName, '1')).rejects.toThrow('Data not found');
            expect(masterRepository.findById).toHaveBeenCalledWith(modelName, '1');
            expect(masterRepository.remove).not.toHaveBeenCalled();
        });

        it('should delete master data successfully', async () => {
            const existing = { id: '1', name: 'Test' };
            const modelName = 'masterJabatan';
            (masterRepository.findById as jest.Mock).mockResolvedValue(existing);
            (masterRepository.remove as jest.Mock).mockResolvedValue(existing);

            const result = await deleteMasterData(modelName, '1');

            expect(masterRepository.findById).toHaveBeenCalledWith(modelName, '1');
            expect(masterRepository.remove).toHaveBeenCalledWith(modelName, '1');
            expect(result).toEqual(existing);
        });
    });
});
