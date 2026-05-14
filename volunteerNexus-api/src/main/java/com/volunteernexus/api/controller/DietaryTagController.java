package com.volunteernexus.api.controller;

import com.volunteernexus.api.entity.DietaryTag;
import com.volunteernexus.api.service.DietaryTagService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/dietary-tags")
public class DietaryTagController {

    private final DietaryTagService dietaryTagService;

    public DietaryTagController(DietaryTagService dietaryTagService) {
        this.dietaryTagService = dietaryTagService;
    }

    @GetMapping
    public List<DietaryTag> getAll() {
        return dietaryTagService.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<DietaryTag> getById(@PathVariable Long id) {
        return dietaryTagService.findById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public DietaryTag create(@RequestBody DietaryTag tag) {
        return dietaryTagService.save(tag);
    }

    @PutMapping("/{id}")
    public ResponseEntity<DietaryTag> update(@PathVariable Long id, @RequestBody DietaryTag tag) {
        return dietaryTagService.update(id, tag)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        return dietaryTagService.delete(id)
            ? ResponseEntity.noContent().build()
            : ResponseEntity.notFound().build();
    }
}
