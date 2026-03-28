package njikammbehou.test.dbdigital.service;

import njikammbehou.test.dbdigital.dto.AuthRequest;
import njikammbehou.test.dbdigital.dto.AuthResponse;
import njikammbehou.test.dbdigital.dto.ChangePasswordRequest;
import njikammbehou.test.dbdigital.dto.RegisterRequest;
import njikammbehou.test.dbdigital.dto.UserResponse;

import java.util.List;

public interface AuthService {
    AuthResponse register(RegisterRequest request);
    AuthResponse login(AuthRequest request);
    AuthResponse refresh(String refreshToken);
    void logout(String token);
    void changePassword(ChangePasswordRequest request);

    // admin operations
    List<UserResponse> getAllUsers();
    void deleteUser(Long id);

    UserResponse getCurrentUser(String email);

    // password reset flow
    String forgotPassword(String email);
    void resetPassword(String token, String newPassword);
}

