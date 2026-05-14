package com.volunteernexus.api.repository;

import com.volunteernexus.api.entity.MenuItem;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface MenuItemRepository extends JpaRepository<MenuItem, Long> {
    List<MenuItem> findByActiveTrue();
    List<MenuItem> findByCategoriesId(Long categoryId);
    List<MenuItem> findByDietaryTagsId(Long tagId);
}
