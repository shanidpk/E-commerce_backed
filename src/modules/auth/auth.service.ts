import { Injectable, UnauthorizedException } from "@nestjs/common";
import { AuthRepository } from "./auth.repository";
import { LoginDto } from "./dto/login.dto";
import { RegisterDto } from "./dto/register.dto";
import { JwtService } from "@nestjs/jwt";
import * as bcrypt from 'bcrypt';


@Injectable()

export class AuthService {
    constructor(
        private readonly jwtService: JwtService,
        private readonly authRepository: AuthRepository
    ) { }

    register(registerDto: RegisterDto) {
        return this.authRepository.register(registerDto);
    }

    async login(loginDto: LoginDto) {

        const user = await this.authRepository.login(loginDto.email);

        if (!user) {
            throw new UnauthorizedException("Invalid email or password");
        }

        const isMatch = await bcrypt.compare(loginDto.password, user.password);

        if (!isMatch) {
            throw new UnauthorizedException("Invalid email or password");
        }

        const token = this.jwtService.sign({
            sub: user._id,
            email: user.email,
        });

        return {
            status: true,
            access_token: token,
        };
    }
}