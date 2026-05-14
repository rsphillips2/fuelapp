package com.volunteernexus.api.controller;

import com.volunteernexus.api.entity.MenuCategory;
import com.volunteernexus.api.service.MenuCategoryService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/menu-categories")
public class MenuCategoryController {

    private final MenuCategoryService menuCategoryService;

    public MenuCategoryController(MenuCategoryService menuCategoryService) {
        this.menuCategoryService = menuCategoryService;
    }

    @GetMapping
    public List<MenuCategory> getAll() {
        return menuCategoryService.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<MenuCategory> getById(@PathVariable Long id) {
        return menuCategoryService.findById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public MenuCategory create(@RequestBody MenuCategory category) {
        return menuCategoryService.save(category);
    }

    @PutMapping("/{id}")
    public ResponseEntity<MenuCategory> update(@PathVariable Long id, @RequestBody MenuCategory category) {
        return menuCategoryService.update(id, category)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        return menuCategoryService.delete(id)
            ? ResponseEntity.noContent().build()
            : ResponseEntity.notFound().build();
    }
}
