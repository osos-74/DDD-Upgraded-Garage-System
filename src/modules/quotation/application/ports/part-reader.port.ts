export interface PartInfo {
    id: string;
    name: string;
    quantity: number;
    sellingPrice: number;

}

export interface PartReaderPort {
    findById(id: string): Promise<PartInfo | null>;
}
export const PART_REPOSITORY = Symbol("PART_REPOSITORY");
