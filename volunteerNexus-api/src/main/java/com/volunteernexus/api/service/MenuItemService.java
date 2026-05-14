package com.volunteernexus.api.service;

import com.volunteernexus.api.entity.MenuItem;
import com.volunteernexus.api.repository.MenuItemRepository;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class MenuItemService {

    private final MenuItemRepository menuItemRepository;

    public MenuItemService(MenuItemRepository menuItemRepository) {
        this.menuItemRepository = menuItemRepository;
    }

    public List<MenuItem> findAll() {
        return menuItemRepository.findAll();
    }

    public List<MenuItem> findActive() {
        return menuItemRepository.findByActiveTrue();
    }

    public Optional<MenuItem> findById(Long id) {
        return menuItemRepository.findById(id);
    }

    public MenuItem save(MenuItem item) {
        return menuItemRepository.save(item);
    }

    public Optional<MenuItem> update(Long id, MenuItem updated) {
        return menuItemRepository.findById(id).map(existing -> {
            existing.setName(updated.getName());
            existing.setDescription(updated.getDescription());
            existing.setPrice(updated.getPrice());
            existing.setImageUrl(updated.getImageUrl());
            existing.setActive(updated.getActive());
            existing.setDietaryTags(updated.getDietaryTags());
            existing.setCategories(updated.getCategories());
            return menuItemRepository.save(existing);
        });
    }

    public boolean delete(Long id) {
        if (menuItemRepository.existsById(id)) {
            menuItemRepository.deleteById(id);
            return true;
        }
        return false;
    }

    public List<MenuItem> findByCategory(Long categoryId) {
        return menuItemRepository.findByCategoriesId(categoryId);
    }

    public List<MenuItem> findByDietaryTag(Long tagId) {
        return menuItemRepository.findByDietaryTagsId(tagId);
    }
}
