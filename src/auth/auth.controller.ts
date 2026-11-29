
import { Body, Controller, Post } from "@nestjs/common";
import { ApiTags, ApiOperation } from "@nestjs/swagger";
import { AuthService } from "./auth.service.js";
import { RegisterDto } from "./dto/register.dto.js";
import { LoginDto } from "./dto/login.dto.js";

@ApiTags("Auth")
@Controller("auth")
export class AuthController {
    constructor(private authService: AuthService) {}
    
    @Post("register")
    @ApiOperation({ summary: "Register akun baru" })
    register(@Body() data: RegisterDto) {
        return this.authService.register(data);
    }

    @Post("login")
    @ApiOperation({ summary: "Login akun" })
    login(@Body() data: LoginDto) {
        return this.authService.login(data);
    }
}
