package com.example.mock_test_backend.Service;

import com.example.mock_test_backend.Model.User;
import com.example.mock_test_backend.Repository.UserRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class UserService {
    @Autowired
    UserRepo userRepo;

    public String addUserData(User user) {
        userRepo.save(user);
        return "success";
    }
}
