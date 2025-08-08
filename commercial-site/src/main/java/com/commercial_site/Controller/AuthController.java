package com.commercial_site.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.commercial_site.Model.User;
import com.commercial_site.Security.JwtTokenProvider;
import com.commercial_site.Service.AuthService;
import com.commercial_site.dto.AuthRequest;

@RestController
@RequestMapping("/auth")
public class AuthController {
    @Autowired
    private AuthService authService;

    @Autowired
    private JwtTokenProvider jwtTokenProvider;

    @Autowired
    private BCryptPasswordEncoder passwordEncoder;

    @PostMapping("/register")
    public ResponseEntity<String> register(@RequestBody AuthRequest request) {
        if (authService.findByUsername(request.getUsername()) != null) {
            return ResponseEntity.ok("Username already exists!");
        }
        return ResponseEntity.ok(authService.saveUser(request));
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody AuthRequest request) {
        System.out.println("Username: " + request.getUsername());
        System.out.println("Password: " + request.getPassword());

        User foundUser = authService.findByUsername(request.getUsername());
        if (foundUser != null && passwordEncoder.matches(request.getPassword(), foundUser.getPassword())) {
            String token = jwtTokenProvider.generateToken(foundUser.getUsername());

            return ResponseEntity.ok("Bearer " + token);
        }

        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid username or password!");
    }

}
