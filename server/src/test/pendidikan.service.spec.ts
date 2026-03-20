import { getAllPendidikan, createPendidikan, deletePendidikan, getByIdPegawai, updatePendidikan } from "../modules/hris/pendidikan/pendidikan.service";
import * as pendidikanRepository from "../modules/hris/pendidikan/pendidikan.repository";

// Mock the entire repository to test in isolation
jest.mock('../modules/hris/pendidikan/pendidikan.repository');

describe('Pendidikan Service', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    describe('getAllPendidikan', () => {
        it('should return paginated result', async () => {
            const mockResult = { data: [], total: 0, page: 1, limit: 10, totalPages: 0 };
            (pendidikanRepository.findMany as jest.Mock).mockResolvedValue(mockResult);

            const query = { page: 1, limit: 10 };
            const result = await getAllPendidikan(query);

            expect(pendidikanRepository.findMany).toHaveBeenCalledWith(query);
            expect(result).toEqual(mockResult);
        });
    });

    describe('createPendidikan', () => {
        it('should create a new pendidikan record', async () => {
            const payload: any = { namaSekolah: "SMA N 1", status: "ACTIVE" };
            const mockResult = { id: "1", ...payload };

            (pendidikanRepository.create as jest.Mock).mockResolvedValue(mockResult);

            const result = await createPendidikan(payload);

            expect(pendidikanRepository.create).toHaveBeenCalledWith(payload);
            expect(result).toEqual(mockResult);
        });

        it('should parse dates correctly when creating', async () => {
            const payload: any = { namaSekolah: "Kampus Baru", tanggalKelulusan: "2026-03-20T00:00:00.000Z" };
            const expectedData = { ...payload, tanggalKelulusan: new Date("2026-03-20T00:00:00.000Z") };
            
            (pendidikanRepository.create as jest.Mock).mockResolvedValue({ id: "1", ...expectedData });

            await createPendidikan(payload);

            expect(pendidikanRepository.create).toHaveBeenCalledWith(expectedData);
        });
    });

    describe('deletePendidikan', () => {
        it('should throw an error if data is not found', async () => {
            (pendidikanRepository.remove as jest.Mock).mockRejectedValue({ code: 'P2025' });

            await expect(deletePendidikan("1")).rejects.toThrow("Data not found");
            expect(pendidikanRepository.remove).toHaveBeenCalledWith("1");
        });

        it('should delete pendidikan successfully', async () => {
            const existing = { id: "1", namaSekolah: "SMA" };
            (pendidikanRepository.remove as jest.Mock).mockResolvedValue(existing);

            const result = await deletePendidikan("1");

            expect(pendidikanRepository.remove).toHaveBeenCalledWith("1");
            expect(result).toEqual(existing);
        });
    });

    describe('getByIdPegawai', () => {
        it('should return a pendidikan array by idPegawai', async () => {
            const mockData = [{ id: "1", idPegawai: "1", namaSekolah: "Test" }];
            (pendidikanRepository.findByIdPegawai as jest.Mock).mockResolvedValue(mockData);

            const result = await getByIdPegawai("1");

            expect(pendidikanRepository.findByIdPegawai).toHaveBeenCalledWith("1");
            expect(result).toEqual(mockData);
        });
    });

    describe('updatePendidikan', () => {
        it('should throw an error if data is not found', async () => {
            (pendidikanRepository.update as jest.Mock).mockRejectedValue({ code: 'P2025' });

            await expect(updatePendidikan("1", {} as any)).rejects.toThrow("Data not found");
            expect(pendidikanRepository.update).toHaveBeenCalledWith("1", {});
        });

        it('should update pendidikan with new data', async () => {
            const payload: any = { namaSekolah: "New Name" };
            const mockResult = { id: "1", ...payload };

            (pendidikanRepository.update as jest.Mock).mockResolvedValue(mockResult);

            const result = await updatePendidikan("1", payload);

            expect(pendidikanRepository.update).toHaveBeenCalledWith("1", payload);
            expect(result).toEqual(mockResult);
        });
    }); 
});
