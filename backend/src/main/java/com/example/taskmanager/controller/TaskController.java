package com.example.taskmanager.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.beans.factory.annotation.Autowired;

import com.example.taskmanager.entity.Task;
import com.example.taskmanager.service.TaskService;

import java.util.List;

@RestController
@RequestMapping("/tasks")
public class TaskController {

    @Autowired
    private TaskService service;

    @PostMapping
    public Task create(@RequestBody Task t) {
        return service.createTask(t);
    }

    @GetMapping
    public List<Task> getAll() {
        return service.getAllTasks();
    }

    @PutMapping("/{id}")
    public Task update(@PathVariable Long id, @RequestBody Task t) {
        return service.updateTask(id, t);
    }

    @PutMapping("/{id}/complete")
    public Task markComplete(@PathVariable Long id) {
        return service.markTaskComplete(id);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.deleteTask(id);
    }
}
