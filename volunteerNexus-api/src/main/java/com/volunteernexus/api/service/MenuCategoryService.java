package com.volunteernexus.api.service;

import com.volunteernexus.api.entity.MenuCategory;
import com.volunteernexus.api.repository.MenuCategoryRepository;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class MenuCategoryService {

    private final MenuCategoryRepository menuCategoryRepository;

    public MenuCategoryService(MenuCategoryRepository menuCategoryRepository) {
        this.menuCategoryRepository = menuCategoryRepository;
    }

    public List<MenuCategory> findAll() {
        return menuCategoryRepository.findAll();
    }

    public Optional<MenuCategory> findById(Long id) {
        return menuCategoryRepository.findById(id);
    }

    public MenuCategory save(MenuCategory category) {
        return menuCategoryRepository.save(category);
    }

    public Optional<MenuCategory> update(Long id, MenuCategory updated) {
        return menuCategoryRepository.findById(id).map(existing -> {
            existing.setName(updated.getName());
            existing.setDescription(updated.getDescription());
            return menuCategoryRepository.save(existing);
        });
    }

    public boolean delete(Long id) {
        if (menuCategoryRepository.existsById(id)) {
            menuCategoryRepository.deleteById(id);
            return true;
        }
        return false;
    }
}
