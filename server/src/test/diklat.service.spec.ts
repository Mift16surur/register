import { getAllDiklat, createDiklat, deleteDiklat, getByIdPegawai, updateDiklat } from "../modules/hris/diklat/diklat.service";
import * as diklatRepository from "../modules/hris/diklat/diklat.repository";

// Mock the entire repository to test in isolation
jest.mock('../modules/hris/diklat/diklat.repository');

describe('Diklat Service', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    describe('getAllDiklat', () => {
        it('should return paginated result', async () => {
            const mockResult = { data: [], total: 0, page: 1, limit: 10, totalPages: 0 };
            (diklatRepository.findMany as jest.Mock).mockResolvedValue(mockResult);

            const query = { page: 1, limit: 10 };
            const result = await getAllDiklat(query);

            expect(diklatRepository.findMany).toHaveBeenCalledWith(query);
            expect(result).toEqual(mockResult);
        });
    });

    describe('createDiklat', () => {
        it('should create a new diklat record', async () => {
            const payload: any = { namaPelatihan: "Basic Training" };
            const mockResult = { id: "1", ...payload };

            (diklatRepository.create as jest.Mock).mockResolvedValue(mockResult);

            const result = await createDiklat(payload);

            expect(diklatRepository.create).toHaveBeenCalledWith(payload);
            expect(result).toEqual(mockResult);
        });

        it('should parse dates correctly when creating', async () => {
            const payload: any = { namaPelatihan: "Training", tanggalAwalPelatihan: "2026-03-20T00:00:00.000Z" };
            const expectedData = { ...payload, tanggalAwalPelatihan: new Date("2026-03-20T00:00:00.000Z") };
            
            (diklatRepository.create as jest.Mock).mockResolvedValue({ id: "1", ...expectedData });

            await createDiklat(payload);

            expect(diklatRepository.create).toHaveBeenCalledWith(expectedData);
        });
    });

    describe('deleteDiklat', () => {
        it('should throw an error if data is not found', async () => {
            (diklatRepository.remove as jest.Mock).mockRejectedValue({ code: 'P2025' });

            await expect(deleteDiklat("1")).rejects.toThrow("Data not found");
            expect(diklatRepository.remove).toHaveBeenCalledWith("1");
        });

        it('should delete diklat successfully', async () => {
            const existing = { id: "1", namaPelatihan: "User" };
            (diklatRepository.remove as jest.Mock).mockResolvedValue(existing);

            const result = await deleteDiklat("1");

            expect(diklatRepository.remove).toHaveBeenCalledWith("1");
            expect(result).toEqual(existing);
        });
    });

    describe('getByIdPegawai', () => {
        it('should return a diklat array by idPegawai', async () => {
            const mockDiklat = [{ id: "1", idPegawai: "1", namaPelatihan: "Test" }];
            (diklatRepository.findByIdPegawai as jest.Mock).mockResolvedValue(mockDiklat);

            const result = await getByIdPegawai("1");

            expect(diklatRepository.findByIdPegawai).toHaveBeenCalledWith("1");
            expect(result).toEqual(mockDiklat);
        });
    });

    describe('updateDiklat', () => {
        it('should throw an error if data is not found', async () => {
            (diklatRepository.update as jest.Mock).mockRejectedValue({ code: 'P2025' });

            await expect(updateDiklat("1", {} as any)).rejects.toThrow("Data not found");
            expect(diklatRepository.update).toHaveBeenCalledWith("1", {});
        });

        it('should update diklat with new data', async () => {
            const payload: any = { namaPelatihan: "New Name" };
            const mockResult = { id: "1", ...payload };

            (diklatRepository.update as jest.Mock).mockResolvedValue(mockResult);

            const result = await updateDiklat("1", payload);

            expect(diklatRepository.update).toHaveBeenCalledWith("1", payload);
            expect(result).toEqual(mockResult);
        });
    }); 
});
