package me.thilinajayamal.mtn.config;

import lombok.RequiredArgsConstructor;
import me.thilinajayamal.mtn.entity.User;
import me.thilinajayamal.mtn.entity.enums.Role;
import me.thilinajayamal.mtn.repository.UserRepository;
import org.jspecify.annotations.NonNull;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.Optional;

@Component
@RequiredArgsConstructor
public class AdminUserInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String @NonNull ... args) {
        String adminEmail = "admin@example.com";

        // Check if an admin already exists to prevent duplicates
        Optional<User> existingAdmin = userRepository.findByEmail(adminEmail);

        if (existingAdmin.isEmpty()) {
            User admin = new User();
            admin.setFullName("System Admin");
            admin.setEmail(adminEmail);
            admin.setPassword(passwordEncoder.encode("Admin@123")); // Use a secure password
            admin.setRole(Role.ROLE_ADMIN);

            userRepository.save(admin);
            System.out.println("✅ Default Admin User created: " + adminEmail);
        } else {
            System.out.println("ℹ️ Admin user already exists. Skipping initialization.");
        }
    }
}
