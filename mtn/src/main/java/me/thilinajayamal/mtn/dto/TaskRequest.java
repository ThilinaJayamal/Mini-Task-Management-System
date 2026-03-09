package me.thilinajayamal.mtn.dto;

import jakarta.validation.constraints.*;
import lombok.Getter;
import lombok.Setter;
import me.thilinajayamal.mtn.entity.enums.Priority;
import me.thilinajayamal.mtn.entity.enums.Status;

import java.time.LocalDate;

@Getter
@Setter
public class TaskRequest {

    @NotBlank(message = "Title is required")
    @Size(min = 3, max = 100, message = "Title must be between 3 and 100 characters")
    private String title;

    @Size(max = 500, message = "Description cannot exceed 500 characters")
    private String description;

    @NotNull(message = "Status is required")
    private Status status;

    @NotNull(message = "Priority is required")
    private Priority priority;

    @NotNull(message = "Due date is required")
    @FutureOrPresent(message = "Due date must be today or future date")
    private LocalDate dueDate;
}