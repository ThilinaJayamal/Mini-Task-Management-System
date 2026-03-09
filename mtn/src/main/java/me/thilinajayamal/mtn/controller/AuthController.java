package me.thilinajayamal.mtn.controller;

import jakarta.validation.Valid;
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
public class AuthController {

    private final AuthService authService;

    @PostMapping("signup")
    public ResponseEntity<AuthResponseDto> signup(
            @Validated(AuthRequestDto.Signup.class) @RequestBody AuthRequestDto authRequestDto
    ){
        return authService.signup(authRequestDto);
    }

    @PostMapping("login")
    public ResponseEntity<AuthResponseDto> login(
            @Validated(AuthRequestDto.Login.class) @RequestBody AuthRequestDto authRequestDto
    ){
        return authService.login(authRequestDto);
    }
}
