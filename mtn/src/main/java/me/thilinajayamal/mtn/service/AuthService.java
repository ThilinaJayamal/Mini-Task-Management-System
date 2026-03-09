package me.thilinajayamal.mtn.service;

import lombok.AllArgsConstructor;
import me.thilinajayamal.mtn.dto.AuthRequestDto;
import me.thilinajayamal.mtn.dto.AuthResponseDto;
import me.thilinajayamal.mtn.entity.enums.Role;
import me.thilinajayamal.mtn.entity.User;
import me.thilinajayamal.mtn.exception.BadRequestException;
import me.thilinajayamal.mtn.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@AllArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;

    public ResponseEntity<AuthResponseDto> signup(AuthRequestDto authRequestDto) {

        // Check if user already exists
        if (userRepository.findByEmail(authRequestDto.getEmail()).isPresent()) {
           throw new BadRequestException("User already exists");
        }

        User user = new User();
        user.setEmail(authRequestDto.getEmail());
        user.setFullName(authRequestDto.getFullName());
        user.setPassword(passwordEncoder.encode(authRequestDto.getPassword()));
        user.setRole(Role.ROLE_USER);

        User newUser = userRepository.save(user);

        String jwtToken = jwtService.generateToken(newUser);

        AuthResponseDto responseDto = new AuthResponseDto();
        responseDto.setToken(jwtToken);
        responseDto.setRole(user.getRole().name());
        responseDto.setUsername(user.getUsername());

        return new ResponseEntity<>(responseDto, HttpStatus.CREATED);
    }

    public ResponseEntity<AuthResponseDto> login(AuthRequestDto authRequestDto) {

        // Authenticate user credentials
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        authRequestDto.getEmail(),
                        authRequestDto.getPassword()
                )
        );

        User user = (User) authentication.getPrincipal();


        String jwtToken = jwtService.generateToken(user);

        AuthResponseDto responseDto = new AuthResponseDto();
        responseDto.setToken(jwtToken);
        responseDto.setRole(user.getRole().name());
        responseDto.setUsername(user.getUsername());

        return ResponseEntity.ok(responseDto);
    }
}
