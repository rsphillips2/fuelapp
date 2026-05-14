package com.volunteernexus.api.service;

import com.volunteernexus.api.entity.DietaryTag;
import com.volunteernexus.api.repository.DietaryTagRepository;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class DietaryTagService {

    private final DietaryTagRepository dietaryTagRepository;

    public DietaryTagService(DietaryTagRepository dietaryTagRepository) {
        this.dietaryTagRepository = dietaryTagRepository;
    }

    public List<DietaryTag> findAll() {
        return dietaryTagRepository.findAll();
    }

    public Optional<DietaryTag> findById(Long id) {
        return dietaryTagRepository.findById(id);
    }

    public DietaryTag save(DietaryTag tag) {
        return dietaryTagRepository.save(tag);
    }

    public Optional<DietaryTag> update(Long id, DietaryTag updated) {
        return dietaryTagRepository.findById(id).map(existing -> {
            existing.setName(updated.getName());
            existing.setDescription(updated.getDescription());
            return dietaryTagRepository.save(existing);
        });
    }

    public boolean delete(Long id) {
        if (dietaryTagRepository.existsById(id)) {
            dietaryTagRepository.deleteById(id);
            return true;
        }
        return false;
    }
}
