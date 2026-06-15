package com.workflow.backend.controller;

import com.workflow.backend.entity.Task;
import com.workflow.backend.repository.TaskRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/tasks")
@CrossOrigin(origins = "*")
public class TaskController {

    @Autowired
    private TaskRepository repository;

    // GET ALL TASKS
    @GetMapping
    public List<Task> getAllTasks() {
        return repository.findAll();
    }

    // CREATE TASK
    @PostMapping
    public Task createTask(@RequestBody Task task) {
        return repository.save(task);
    }

    // UPDATE TASK
    @PutMapping("/{id}")
    public Task updateTask(@PathVariable Long id,
                           @RequestBody Task updatedTask) {

        Task task = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Task not found"));

        task.setTitle(updatedTask.getTitle());
        task.setDescription(updatedTask.getDescription());
        task.setStatus(updatedTask.getStatus());
        task.setAssignedTo(updatedTask.getAssignedTo());

        return repository.save(task);
    }

    // DELETE TASK
    @DeleteMapping("/{id}")
    public String deleteTask(@PathVariable Long id) {

        repository.deleteById(id);

        return "Task Deleted Successfully";
    }
}