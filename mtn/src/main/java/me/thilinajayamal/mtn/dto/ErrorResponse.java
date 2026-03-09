package me.thilinajayamal.mtn.dto;

import lombok.Builder;
import lombok.Data;
import java.time.LocalDateTime;
import io.swagger.v3.oas.annotations.media.Schema;

@Data
@Builder
public class ErrorResponse {

    @Schema(example = "401")
    private int status;

    @Schema(example = "UNAUTHORIZED")
    private String error;

    @Schema(example = "Invalid email or password")
    private String message;

    @Schema(example = "/auth/login")
    private String path;

    @Schema(example = "2026-03-09T22:49:06.073")
    private LocalDateTime timestamp;
}