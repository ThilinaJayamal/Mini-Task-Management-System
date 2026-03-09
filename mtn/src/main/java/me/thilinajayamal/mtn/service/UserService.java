package me.thilinajayamal.mtn.service;

import lombok.RequiredArgsConstructor;
import me.thilinajayamal.mtn.dto.UserResponseDTO;
import me.thilinajayamal.mtn.entity.User;
import me.thilinajayamal.mtn.repository.UserRepository;
import org.springframework.stereotype.Service;

@RequiredArgsConstructor
@Service
public class UserService {
    private final UserRepository userRepository;

    public UserResponseDTO findByUsername(String username) {
        User user = userRepository.findByEmail(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        UserResponseDTO userResponseDTO = UserResponseDTO.builder()
                .id(user.getId())
                .fullName(user.getFullName())
                .email(user.getEmail())
                .role(user.getRole().name())
                .createdAt(user.getCreatedAt())
                .updatedAt(user.getUpdatedAt())
                .build();

        return userResponseDTO;
    }
}
