
export interface ServiceInfo {
    id: string;
    name: string;
    sellingPrice: number;
    
}

export interface ServiceReaderPort {
    findById(id: string): Promise<ServiceInfo | null>;
}
