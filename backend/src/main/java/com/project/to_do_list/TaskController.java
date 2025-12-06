package com.project.to_do_list;

import org.springframework.web.bind.annotation.*;
import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/tasks")
@CrossOrigin(origins = "*")
public class TaskController {

    private List<Task> tasks = new ArrayList<>();

    @GetMapping
    public List<Task> getTasks() {
        return tasks;
    }

    @PostMapping
    public String addTask(@RequestBody Task task) {
        tasks.add(task);
        return "Task added";
    }

    @DeleteMapping("/{index}")
    public String deleteTask(@PathVariable int index) {
        tasks.remove(index);
        return "Task deleted";
    }
}
