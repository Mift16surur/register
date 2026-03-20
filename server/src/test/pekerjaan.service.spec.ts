import { getAllPekerjaan, createPekerjaan,deletePekerjaan,getByIdPegawai,updatePekerjaan } from "../modules/hris/pekerjaan/pekerjaan.service";
import * as pekerjaanRepository from "../modules/hris/pekerjaan/pekerjaan.repository";

// Mock the entire repository to test in isolation
jest.mock('../modules/hris/pekerjaan/pekerjaan.repository');

describe('Pekerjaan Service', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    describe('getAllPekerjaan', () => {
        it('should return paginated result', async () => {
            const mockResult = { data: [], total: 0, page: 1, limit: 10, totalPages: 0 };
            (pekerjaanRepository.findMany as jest.Mock).mockResolvedValue(mockResult);

            const query = { page: 1, limit: 10 };
            const result = await getAllPekerjaan(query);

            expect(pekerjaanRepository.findMany).toHaveBeenCalledWith(query);
            expect(result).toEqual(mockResult);
        });
    });

    describe('createPekerjaan', () => {
        it('should create a new pekerjaan', async () => {
            const payload: any = { namaPekerjaan: "Test" };
            const mockResult = { id: "1", ...payload };

            (pekerjaanRepository.create as jest.Mock).mockResolvedValue(mockResult);

            const result = await createPekerjaan(payload);

            expect(pekerjaanRepository.create).toHaveBeenCalledWith(payload);
            expect(result).toEqual(mockResult);
        });
    });

    describe('deletePekerjaan', () => {
        it('should throw an error if data is not found', async () => {
            (pekerjaanRepository.remove as jest.Mock).mockRejectedValue({ code: 'P2025' });

            await expect(deletePekerjaan("1")).rejects.toThrow("Data not found");
            expect(pekerjaanRepository.remove).toHaveBeenCalledWith("1");
        });

        it('should delete pekerjaan successfully', async () => {
            const existing = { id: "1", namaPekerjaan: "User" };
            (pekerjaanRepository.remove as jest.Mock).mockResolvedValue(existing);

            const result = await deletePekerjaan("1");

            expect(pekerjaanRepository.remove).toHaveBeenCalledWith("1");
            expect(result).toEqual(existing);
        });
    });

    describe('getByIdPegawai', () => {
        it('should return a pekerjaan array by idPegawai', async () => {
            const mockPekerjaan = [{ id: "1", idPegawai: "1", namaPekerjaan: "Test" }];
            (pekerjaanRepository.findByIdPegawai as jest.Mock).mockResolvedValue(mockPekerjaan);

            const result = await getByIdPegawai("1");

            expect(pekerjaanRepository.findByIdPegawai).toHaveBeenCalledWith("1");
            expect(result).toEqual(mockPekerjaan);
        });
    });

    describe('updatePekerjaan', () => {
        it('should throw an error if data is not found', async () => {
            (pekerjaanRepository.update as jest.Mock).mockRejectedValue({ code: 'P2025' });

            await expect(updatePekerjaan("1", {} as any)).rejects.toThrow("Data not found");
            expect(pekerjaanRepository.update).toHaveBeenCalledWith("1", {});
        });

        it('should update pekerjaan with new data', async () => {
            const existing = { id: "1", namaPekerjaan: "Old Name" };
            const payload: any = { namaPekerjaan: "New Name" };
            const mockResult = { id: "1", ...payload };

            (pekerjaanRepository.update as jest.Mock).mockResolvedValue(mockResult);

            const result = await updatePekerjaan("1", payload);

            expect(pekerjaanRepository.update).toHaveBeenCalledWith("1", payload);
            expect(result).toEqual(mockResult);
        });
    }); 
})