package njikammbehou.test.dbdigital.service.impl;

import njikammbehou.test.dbdigital.dto.*;
import njikammbehou.test.dbdigital.model.User;
import njikammbehou.test.dbdigital.repository.UserRepository;
import njikammbehou.test.dbdigital.security.TokenPair;
import njikammbehou.test.dbdigital.security.TokenService;
import njikammbehou.test.dbdigital.service.AuthService;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.regex.Pattern;
import java.util.stream.Collectors;

@Service
public class AuthServiceImpl implements AuthService {

    private static final Set<String> ALLOWED = Set.of("CLIENT", "AGENT", "ADMINISTRATEUR", "CHAUFFEUR");
    private static final Pattern STRONG_PW = Pattern.compile("^(?=.*[A-Z])(?=.*\\d).{10,}$");

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final TokenService tokenService;
    private final AuthenticationManager authenticationManager;

    private final Map<String, ResetInfo> resetTokens = new ConcurrentHashMap<>();
    private final long resetTokenTtlSeconds = 60 * 60; // 1 hour

    private final Map<String, Integer> failedLoginAttempts = new ConcurrentHashMap<>();
    private final Map<String, Instant> lockedUntil = new ConcurrentHashMap<>();
    private final int MAX_ATTEMPTS = 5;
    private final long LOCK_MINUTES = 15;

    private final Map<String, Instant> forgotPasswordTimestamps = new ConcurrentHashMap<>();
    private final long FORGOT_PASSWORD_COOLDOWN_SECONDS = 60; // 1 minute

    public AuthServiceImpl(UserRepository userRepository,
                           PasswordEncoder passwordEncoder,
                           TokenService tokenService,
                           AuthenticationManager authenticationManager) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.tokenService = tokenService;
        this.authenticationManager = authenticationManager;
    }

    @Override
    public AuthResponse register(RegisterRequest request) {
        if (request.getEmail() == null) throw new IllegalArgumentException("email required");
        Optional<User> existing = userRepository.findByEmail(request.getEmail());
        if (existing.isPresent()) {
            throw new RuntimeException("User already exists");
        }
        if (request.getPassword() == null || !isValidPassword(request.getPassword())) {
            throw new IllegalArgumentException("Password does not meet strength requirements");
        }

        boolean isAdmin = false;
        var auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth != null && auth.getAuthorities() != null) {
            isAdmin = auth.getAuthorities().stream().anyMatch(a -> "ROLE_ADMINISTRATEUR".equals(a.getAuthority()));
        }

        Set<String> roles = new HashSet<>();
        if (isAdmin) {
            if (request.getRoles() == null || request.getRoles().isEmpty()) {
                throw new IllegalArgumentException("Admin must specify at least one role when creating a user");
            }
            roles = normalizeRoles(request.getRoles());
            if (roles.contains("ROLE_CLIENT")) {
                throw new IllegalArgumentException("Admin cannot create CLIENT accounts; clients must self-register");
            }
        } else {
            roles.add("ROLE_CLIENT");
        }

        User user = User.builder()
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .roles(roles)
                .enabled(true)
                .build();
        userRepository.save(user);
        TokenPair pair = tokenService.createTokenPair(user.getEmail(), user.getRoles());
        return new AuthResponse(pair.accessToken(), pair.refreshToken(), user.getEmail(), user.getRoles());
    }

    private boolean isValidPassword(String pw) {
        return pw != null && STRONG_PW.matcher(pw).matches();
    }

    private Set<String> normalizeRoles(Set<Role> input) {
        if (input == null) return Collections.emptySet();
        return input.stream()
                .map(r -> r == null ? "" : r.name().trim().toUpperCase())
                .map(r -> r.startsWith("ROLE_") ? r.substring(5) : r)
                .map(r -> {
                    if (!ALLOWED.contains(r)) throw new IllegalArgumentException("Invalid role: " + r);
                    return "ROLE_" + r;
                })
                .collect(Collectors.toSet());
    }

    @Override
    public AuthResponse login(AuthRequest request) {
        String email = request.getEmail();
        Instant now = Instant.now();
        Instant locked = lockedUntil.get(email);
        if (locked != null && now.isBefore(locked)) {
            throw new RuntimeException("Account locked until " + locked.toString());
        }
        try {
            authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(email, request.getPassword()));
        } catch (AuthenticationException ex) {
            int attempts = failedLoginAttempts.merge(email, 1, Integer::sum);
            if (attempts >= MAX_ATTEMPTS) {
                lockedUntil.put(email, now.plusSeconds(LOCK_MINUTES * 60));
                failedLoginAttempts.remove(email);
                throw new RuntimeException("Account locked due to too many failed attempts. Try again after " + LOCK_MINUTES + " minutes");
            }
            throw new RuntimeException("Invalid credentials. Attempts left: " + (MAX_ATTEMPTS - attempts));
        }
        failedLoginAttempts.remove(email);
        lockedUntil.remove(email);
        User user = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
        TokenPair pair = tokenService.createTokenPair(user.getEmail(), user.getRoles());
        return new AuthResponse(pair.accessToken(), pair.refreshToken(), user.getEmail(), user.getRoles());
    }

    @Override
    public AuthResponse refresh(String refreshToken) {
        TokenPair pair = tokenService.rotateRefreshToken(refreshToken);
        String email = tokenService.getSubject(pair.accessToken());
        User user = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
        return new AuthResponse(pair.accessToken(), pair.refreshToken(), user.getEmail(), user.getRoles());
    }

    @Override
    public void logout(String token) {
        tokenService.revokeByAccessToken(token);
    }

    @Override
    public void changePassword(ChangePasswordRequest request) {
        var auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || auth.getName() == null) throw new RuntimeException("Unauthenticated");
        String email = auth.getName();
        User user = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
        if (!passwordEncoder.matches(request.getCurrentPassword(), user.getPassword())) {
            throw new RuntimeException("Current password is incorrect");
        }
        if (!isValidPassword(request.getNewPassword())) {
            throw new IllegalArgumentException("New password does not meet strength requirements");
        }
        user.setPassword(passwordEncoder.encode(request.getNewPassword()));
        userRepository.save(user);
    }

    @Override
    public List<UserResponse> getAllUsers() {
        return userRepository.findAll().stream()
                .map(u -> new UserResponse(u.getId(), u.getEmail(), u.getRoles(), u.isEnabled()))
                .collect(Collectors.toList());
    }

    @Override
    public void deleteUser(Long id) {
        if (!userRepository.existsById(id)) throw new RuntimeException("User not found");
        userRepository.deleteById(id);
    }

    @Override
    public UserResponse getCurrentUser(String email) {
        User user = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
        return new UserResponse(user.getId(), user.getEmail(), user.getRoles(), user.isEnabled());
    }

    @Override
    public String forgotPassword(String email) {
        Instant now = Instant.now();
        Instant last = forgotPasswordTimestamps.get(email);
        if (last != null && now.isBefore(last.plusSeconds(FORGOT_PASSWORD_COOLDOWN_SECONDS))) {
            throw new RuntimeException("Too many forgot-password requests. Try again later.");
        }
        forgotPasswordTimestamps.put(email, now);
        User user = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
        String token = UUID.randomUUID().toString();
        Instant expiresAt = Instant.now().plusSeconds(resetTokenTtlSeconds);
        resetTokens.put(token, new ResetInfo(user.getEmail(), expiresAt));
        return token;
    }

    @Override
    public void resetPassword(String token, String newPassword) {
        ResetInfo info = resetTokens.get(token);
        if (info == null) throw new RuntimeException("Invalid or expired reset token");
        if (Instant.now().isAfter(info.expiresAt)) {
            resetTokens.remove(token);
            throw new RuntimeException("Reset token expired");
        }
        if (!isValidPassword(newPassword)) throw new IllegalArgumentException("New password does not meet strength requirements");
        User user = userRepository.findByEmail(info.email).orElseThrow(() -> new RuntimeException("User not found"));
        user.setPassword(passwordEncoder.encode(newPassword));
        userRepository.save(user);
        resetTokens.remove(token);
    }

    private static class ResetInfo {
        final String email;
        final Instant expiresAt;

        ResetInfo(String email, Instant expiresAt) {
            this.email = email;
            this.expiresAt = expiresAt;
        }
    }
}

