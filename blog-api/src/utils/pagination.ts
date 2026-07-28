export interface PaginationInput {
    page?: number;
    limit?: number;
}

export interface PaginationResult {
    skip: number;
    take: number;
    page: number;
    limit: number;
}

export const getPagination = (input: PaginationInput): PaginationResult => {
    const page = Math.max(1, input.page || 1);
    const limit = Math.max(1, input.limit || 10);
    const skip = (page - 1) * limit;

    return {
        skip,
        take: limit,
        page,
        limit
    };
};

export const formatPaginatedResponse = <T>(
    data: T[], 
    total: number, 
    page: number, 
    limit: number
) => {
    return {
        data,
        meta: {
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit)
        }
    };
};
