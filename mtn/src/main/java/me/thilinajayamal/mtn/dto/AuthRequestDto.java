package me.thilinajayamal.mtn.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class AuthRequestDto {
    @NotBlank(message = "Full name is required", groups = Signup.class)
    @Size(min = 2, max = 50, message = "Full name must be between 2 and 50 characters", groups = Signup.class)
    private String fullName;

    @NotBlank(message = "Email is required", groups = {Signup.class, Login.class})
    @Email(message = "Invalid email format", groups = {Signup.class, Login.class})
    private String email;

    @NotBlank(message = "Password is required", groups = {Signup.class, Login.class})
    @Size(min = 8, max = 20, message = "Password must be between 8 and 20 characters", groups = Signup.class)
    private String password;

    // Marker interfaces for validation groups
    public interface Signup {}
    public interface Login {}
}
