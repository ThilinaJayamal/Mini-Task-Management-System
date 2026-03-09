package me.thilinajayamal.mtn.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import me.thilinajayamal.mtn.dto.TaskRequest;
import me.thilinajayamal.mtn.entity.Task;
import me.thilinajayamal.mtn.entity.enums.Priority;
import me.thilinajayamal.mtn.entity.enums.Status;
import me.thilinajayamal.mtn.service.TaskService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequiredArgsConstructor
@RequestMapping("api/tasks")
@Tag(name = "Task Management", description = "Operations related to creating, updating, and managing tasks")
public class TaskController {

    private final TaskService taskService;

    @GetMapping
    @Operation(summary = "Get user tasks", description = "Retrieves a paginated list of tasks belonging to the authenticated user. Supports filtering by status and priority.")
    public Page<Task> getAllTasks(
            @Parameter(description = "Filter by task status") @RequestParam(required = false) Status status,
            @Parameter(description = "Filter by task priority") @RequestParam(required = false) Priority priority,
            Pageable pageable
    ){
        return taskService.getAllTasks(status, priority, pageable);
    }

    @GetMapping("/all")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Admin view of all tasks", description = "Allows administrators to view all tasks in the system with filtering options.")
    @ApiResponse(responseCode = "403", description = "Forbidden - User does not have ADMIN role")
    public Page<Task> getAllTasksForAdmin(
            @RequestParam(required = false) Status status,
            @RequestParam(required = false) Priority priority,
            Pageable pageable
    ){
        return taskService.getAllTasksForAdmin(status, priority, pageable);
    }

    @PostMapping
    @Operation(summary = "Create a new task", description = "Creates a new task assigned to the authenticated user.")
    @ApiResponse(responseCode = "201", description = "Task successfully created")
    public Task createTask(@Valid @RequestBody TaskRequest taskRequest){
        return taskService.createTask(taskRequest);
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get a single task", description = "Retrieves detailed information about a specific task by its ID.")
    @ApiResponse(responseCode = "404", description = "Task not found")
    public Task getTask(@PathVariable Long id){
        return taskService.getTask(id);
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update a task", description = "Updates the details of an existing task.")
    public Task updateTask(
            @PathVariable Long id,
            @Valid @RequestBody TaskRequest request
    ){
        return taskService.updateTask(id, request);
    }

    @PostMapping("/{id}/complete")
    @Operation(summary = "Complete a task", description = "Marks a specific task as DONE.")
    public Task completeTask(@PathVariable Long id) {
        return taskService.completeTask(id);
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete a task", description = "Permanently removes a task from the system.")
    public void deleteTask(@PathVariable Long id){
        taskService.deleteTask(id);
    }
}