package com.example.mock_test_backend.Controller;

import com.example.mock_test_backend.Model.User;
import com.example.mock_test_backend.Service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDateTime;

@RestController
@CrossOrigin
public class userController {
    @Autowired
    UserService service;

    @PostMapping("/userData")
    public String userData(@RequestBody User userData){
        userData.setDate(LocalDateTime.now());
       service.addUserData(userData);
       return "success";
    }
}
