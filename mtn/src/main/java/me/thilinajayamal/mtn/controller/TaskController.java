package me.thilinajayamal.mtn.controller;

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
public class TaskController {

    private final TaskService taskService;


    // ================= USER TASKS WITH FILTER =================
    @GetMapping
    public Page<Task> getAllTasks(
            @RequestParam(required = false) Status status,
            @RequestParam(required = false) Priority priority,
            Pageable pageable
    ){
        return taskService.getAllTasks(status, priority, pageable);
    }


    // ================= ADMIN TASK VIEW WITH FILTER =================
    @GetMapping("/all")
    @PreAuthorize("hasRole('ADMIN')")
    public Page<Task> getAllTasksForAdmin(
            @RequestParam(required = false) Status status,
            @RequestParam(required = false) Priority priority,
            Pageable pageable
    ){
        return taskService.getAllTasksForAdmin(status, priority, pageable);
    }


    // ================= CREATE TASK =================
    @PostMapping
    public Task createTask(@Valid @RequestBody TaskRequest taskRequest){
        return taskService.createTask(taskRequest);
    }


    // ================= GET SINGLE TASK =================
    @GetMapping("/{id}")
    public Task getTask(@PathVariable Long id){
        return taskService.getTask(id);
    }


    // ================= UPDATE TASK =================
    @PutMapping("/{id}")
    public Task updateTask(
            @PathVariable Long id,
            @Valid @RequestBody TaskRequest request
    ){
        return taskService.updateTask(id, request);
    }


    // ================= COMPLETE TASK =================
    @PostMapping("/{id}/complete")
    public Task completeTask(@PathVariable Long id) {
        return taskService.completeTask(id);
    }


    // ================= DELETE TASK =================
    @DeleteMapping("/{id}")
    public void deleteTask(@PathVariable Long id){
        taskService.deleteTask(id);
    }
}