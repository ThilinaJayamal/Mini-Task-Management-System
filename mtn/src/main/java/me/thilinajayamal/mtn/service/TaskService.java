package me.thilinajayamal.mtn.service;

import lombok.RequiredArgsConstructor;
import me.thilinajayamal.mtn.dto.TaskRequest;
import me.thilinajayamal.mtn.entity.Task;
import me.thilinajayamal.mtn.entity.User;
import me.thilinajayamal.mtn.entity.enums.Priority;
import me.thilinajayamal.mtn.entity.enums.Role;
import me.thilinajayamal.mtn.entity.enums.Status;
import me.thilinajayamal.mtn.exception.ResourceNotFoundException;
import me.thilinajayamal.mtn.repository.TaskRepository;
import me.thilinajayamal.mtn.repository.UserRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class TaskService {

    private final TaskRepository taskRepository;
    private final UserRepository userRepository;

    // ================= USER TASKS WITH FILTER =================

    public Page<Task> getAllTasks(Status status, Priority priority, Pageable pageable) {

        User currentUser = getCurrentUser();

        if (status != null && priority != null) {
            return taskRepository.findByOwnerAndStatusAndPriority(currentUser, status, priority, pageable);
        }

        if (status != null) {
            return taskRepository.findByOwnerAndStatus(currentUser, status, pageable);
        }

        if (priority != null) {
            return taskRepository.findByOwnerAndPriority(currentUser, priority, pageable);
        }

        return taskRepository.findByOwner(currentUser, pageable);
    }


    // ================= ADMIN VIEW WITH FILTER =================

    public Page<Task> getAllTasksForAdmin(Status status, Priority priority, Pageable pageable) {

        if (status != null && priority != null) {
            return taskRepository.findByStatusAndPriority(status, priority, pageable);
        }

        if (status != null) {
            return taskRepository.findByStatus(status, pageable);
        }

        if (priority != null) {
            return taskRepository.findByPriority(priority, pageable);
        }

        return taskRepository.findAll(pageable);
    }


    // ================= CREATE =================

    public Task createTask(TaskRequest taskRequest) {

        Task task = Task.builder()
                .title(taskRequest.getTitle())
                .description(taskRequest.getDescription())
                .dueDate(taskRequest.getDueDate())
                .status(taskRequest.getStatus())
                .priority(taskRequest.getPriority())
                .owner(getCurrentUser())
                .createdAt(LocalDateTime.now())
                .build();

        return taskRepository.save(task);
    }


    // ================= GET SINGLE TASK =================

    public Task getTask(Long id) {

        User currentUser = getCurrentUser();

        Task task = taskRepository
                .findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Task not found"));

        if (!task.getOwner().getId().equals(currentUser.getId())
                && currentUser.getRole() != Role.ROLE_ADMIN) {
            throw new AccessDeniedException("You cannot view this task");
        }

        return task;
    }


    // ================= UPDATE =================

    public Task updateTask(Long id, TaskRequest request) {

        User currentUser = getCurrentUser();

        Task task = taskRepository
                .findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Task not found"));

        if (!task.getOwner().getId().equals(currentUser.getId())
                && currentUser.getRole() != Role.ROLE_ADMIN) {
            throw new AccessDeniedException("You are not allowed to update this task");
        }

        task.setTitle(request.getTitle());
        task.setDescription(request.getDescription());
        task.setStatus(request.getStatus());
        task.setPriority(request.getPriority());
        task.setDueDate(request.getDueDate());
        task.setUpdatedAt(LocalDateTime.now());

        return taskRepository.save(task);
    }


    // ================= DELETE =================

    public void deleteTask(Long id) {

        User currentUser = getCurrentUser();

        Task task = taskRepository
                .findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Task not found"));

        if (!task.getOwner().getId().equals(currentUser.getId())
                && currentUser.getRole() != Role.ROLE_ADMIN) {
            throw new AccessDeniedException("You are not allowed to delete this task");
        }

        taskRepository.delete(task);
    }


    // ================= COMPLETE TASK =================

    public Task completeTask(Long id) {

        User currentUser = getCurrentUser();

        Task task = taskRepository
                .findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Task not found"));

        if (!task.getOwner().getId().equals(currentUser.getId())
                && currentUser.getRole() != Role.ROLE_ADMIN) {
            throw new AccessDeniedException("You cannot complete this task");
        }

        task.setStatus(Status.DONE);
        task.setUpdatedAt(LocalDateTime.now());

        return taskRepository.save(task);
    }


    // ================= GET CURRENT USER =================

    private User getCurrentUser() {

        Authentication auth = SecurityContextHolder.getContext().getAuthentication();

        return userRepository
                .findByEmail(auth.getName())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
    }
}