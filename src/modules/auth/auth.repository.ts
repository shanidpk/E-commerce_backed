import { Injectable, InternalServerErrorException, Logger, UnauthorizedException } from "@nestjs/common";
import { LoginDto } from "./dto/login.dto";
import { RegisterDto } from "./dto/register.dto";
import { User, UserDocument } from "../users/schemas/user.schema";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { createResponseDto } from "../../common/dto/response.dto"
import * as bcrypt from 'bcrypt';
import { AuthService } from "./auth.service";

@Injectable()

export class AuthRepository {
    constructor(
        @InjectModel(User.name)
        private userModel: Model<UserDocument>,
    ) { }

    async register(registerDto: RegisterDto): Promise<createResponseDto> {

        try {
            const hash = await bcrypt.hash(registerDto.password, 10);

            const user = await this.userModel.create({
                ...registerDto,
                password: hash,
            })

            return {
                status: true,
                _id: user._id,
                createdAt: user.createdAt,
            };
        } catch (error) {
            Logger.error(`Failed to register user with email ${registerDto.email}`, error.stack);
            throw new InternalServerErrorException('User registration failed');
        }
    }

    async login(email: string) {
        return this.userModel.findOne({ email });
    }

}