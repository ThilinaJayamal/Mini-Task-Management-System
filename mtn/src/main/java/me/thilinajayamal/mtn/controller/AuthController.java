package me.thilinajayamal.mtn.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import me.thilinajayamal.mtn.dto.AuthRequestDto;
import me.thilinajayamal.mtn.dto.AuthResponseDto;
import me.thilinajayamal.mtn.service.AuthService;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("auth")
@RequiredArgsConstructor
@Tag(name = "Authentication", description = "Endpoints for user registration and login")
public class AuthController {

    private final AuthService authService;

    @PostMapping("signup")
    @Operation(
            summary = "Register a new user",
            description = "Creates a new user account. By default, new users are assigned the 'USER' role."
    )
    @ApiResponse(responseCode = "201", description = "User successfully registered")
    @ApiResponse(responseCode = "400", description = "Invalid input or email already exists")
    public ResponseEntity<AuthResponseDto> signup(
            @Validated(AuthRequestDto.Signup.class) @RequestBody AuthRequestDto authRequestDto
    ){
        return authService.signup(authRequestDto);
    }

    @PostMapping("login")
    @Operation(
            summary = "Authenticate user",
            description = "Validates credentials and returns a JWT token, username, and role if successful."
    )
    @ApiResponse(responseCode = "200", description = "Authentication successful")
    @ApiResponse(responseCode = "401", description = "Invalid email or password")
    public ResponseEntity<AuthResponseDto> login(
            @Validated(AuthRequestDto.Login.class) @RequestBody AuthRequestDto authRequestDto
    ){
        return authService.login(authRequestDto);
    }
}