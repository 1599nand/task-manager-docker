package com.example.taskmanager.service;

import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Autowired;
import com.example.taskmanager.entity.Task;
import com.example.taskmanager.repository.TaskRepository;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class TaskService {

    @Autowired
    private TaskRepository repo;

    public Task createTask(Task t) {
        t.setCreatedAt(LocalDateTime.now());
        t.setCompleted(false);
        return repo.save(t);
    }

    public List<Task> getAllTasks() {
        return repo.findAll();
    }

    public Task updateTask(Long id, Task newTask) {
        Task t = repo.findById(id).orElseThrow();
        t.setTitle(newTask.getTitle());
        t.setDescription(newTask.getDescription());
        return repo.save(t);
    }

    public Task markTaskComplete(Long id) {
        Task t = repo.findById(id).orElseThrow();
        t.setCompleted(true);
        return repo.save(t);
    }

    public void deleteTask(Long id) {
        repo.deleteById(id);
    }
}
