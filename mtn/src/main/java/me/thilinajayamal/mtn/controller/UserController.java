package me.thilinajayamal.mtn.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import me.thilinajayamal.mtn.dto.UserResponseDTO;
import me.thilinajayamal.mtn.service.UserService;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("api/user")
@Tag(name = "User Management", description = "Operations related to user profiles") // Groups endpoints in Swagger UI
public class UserController {

    private final UserService userService;

    @GetMapping("/me")
    @Operation(
            summary = "Get current user profile",
            description = "Retrieves the profile information of the currently authenticated user based on their JWT token."
    )
    @ApiResponse(responseCode = "200", description = "Successfully retrieved user profile")
    @ApiResponse(responseCode = "401", description = "Unauthorized - Invalid or missing token")
    public UserResponseDTO getCurrentUser(
            @AuthenticationPrincipal UserDetails userDetails
    ) {
        // Fetches user details using the username extracted from the security context
        return userService.findByUsername(userDetails.getUsername());
    }
}