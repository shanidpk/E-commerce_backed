export class createResponseDto {
    status: boolean
    _id: string;
    createdAt: Date;
    message?: string;
}

export class updateResponseDto {
    _id: string;
    updatedAt: Date;
}

export class deleteResponseDto {
    _id: string;
    deleted: boolean;
}


