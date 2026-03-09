package me.thilinajayamal.mtn.controller;

import lombok.RequiredArgsConstructor;
import me.thilinajayamal.mtn.dto.UserResponseDTO;
import me.thilinajayamal.mtn.entity.User;
import me.thilinajayamal.mtn.service.UserService;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("api/user")
public class UserController {

    private final UserService userService;

    @GetMapping("/me")
    public UserResponseDTO getCurrentUser(
            @AuthenticationPrincipal UserDetails userDetails
    ) {
        return userService.findByUsername(userDetails.getUsername());
    }
}
