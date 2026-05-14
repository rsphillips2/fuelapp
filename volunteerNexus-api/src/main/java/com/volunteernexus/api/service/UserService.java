package com.volunteernexus.api.service;

import com.volunteernexus.api.entity.User;
import com.volunteernexus.api.repository.UserRepository;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public List<User> findAll() {
        return userRepository.findAll();
    }

    public Optional<User> findById(Long id) {
        return userRepository.findById(id);
    }

    // Register — hashes password with BCrypt before saving
    public User save(User user) {
        if (user.getPassword() != null && !user.getPassword().isBlank()) {
            user.setPassword(passwordEncoder.encode(user.getPassword()));
        }
        return userRepository.save(user);
    }

    // Login — verifies BCrypt password. Seeded users (no password) set theirs on first login.
    public Optional<User> login(String email, String rawPassword) {
        return userRepository.findByEmail(email).map(user -> {
            if (user.getPassword() == null || user.getPassword().isBlank()) {
                user.setPassword(passwordEncoder.encode(rawPassword));
                return userRepository.save(user);
            }
            if (passwordEncoder.matches(rawPassword, user.getPassword())) {
                return user;
            }
            return null;
        });
    }

    public Optional<User> update(Long id, User updated) {
        return userRepository.findById(id).map(existing -> {
            existing.setEmail(updated.getEmail());
            existing.setFirstName(updated.getFirstName());
            existing.setLastName(updated.getLastName());
            existing.setRole(updated.getRole());
            return userRepository.save(existing);
        });
    }

    public boolean delete(Long id) {
        if (userRepository.existsById(id)) {
            userRepository.deleteById(id);
            return true;
        }
        return false;
    }
}
