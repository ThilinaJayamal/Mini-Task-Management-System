package me.thilinajayamal.mtn.repository;

import me.thilinajayamal.mtn.entity.Task;
import me.thilinajayamal.mtn.entity.User;
import me.thilinajayamal.mtn.entity.enums.Priority;
import me.thilinajayamal.mtn.entity.enums.Status;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TaskRepository extends JpaRepository<Task, Long> {

    // ================= USER FILTERING =================

    Page<Task> findByOwner(User owner, Pageable pageable);

    Page<Task> findByOwnerAndStatus(User owner, Status status, Pageable pageable);

    Page<Task> findByOwnerAndPriority(User owner, Priority priority, Pageable pageable);

    Page<Task> findByOwnerAndStatusAndPriority(
            User owner,
            Status status,
            Priority priority,
            Pageable pageable
    );


    // ================= ADMIN FILTERING =================

    Page<Task> findByStatus(Status status, Pageable pageable);

    Page<Task> findByPriority(Priority priority, Pageable pageable);

    Page<Task> findByStatusAndPriority(
            Status status,
            Priority priority,
            Pageable pageable
    );
}