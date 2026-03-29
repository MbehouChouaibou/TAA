package njikammbehou.test.dbdigital.security;

import njikammbehou.test.dbdigital.model.User;
import njikammbehou.test.dbdigital.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import org.springframework.util.StringUtils;

import java.util.HashSet;
import java.util.Set;
import java.util.stream.Collectors;

@Component
@RequiredArgsConstructor
public class TokenService {

    private final JwtProvider jwtProvider;
    private final UserRepository userRepository;
    private final RefreshTokenStore refreshTokenStore;

    public TokenPair createTokenPair(String email, Set<String> roles) {
        Set<String> authorities = new HashSet<>(roles);
        Set<String> baseRoles = authorities.stream()
                .map(role -> role.startsWith("ROLE_") ? role.substring(5) : role)
                .filter(StringUtils::hasText)
                .collect(Collectors.toSet());
        TokenPair pair = new TokenPair(
                jwtProvider.generateAccessToken(email, authorities, baseRoles),
                jwtProvider.generateRefreshToken(email));
        refreshTokenStore.store(email, pair.refreshToken());
        return pair;
    }

    public TokenPair rotateRefreshToken(String refreshToken) {
        if (refreshToken == null || !jwtProvider.validateToken(refreshToken)) {
            throw new RuntimeException("Invalid refresh token");
        }
        String email = jwtProvider.getSubject(refreshToken);
        if (!refreshTokenStore.matches(email, refreshToken)) {
            throw new RuntimeException("Refresh token revoked or expired");
        }
        User user = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
        return createTokenPair(user.getEmail(), user.getRoles());
    }

    public void revokeByAccessToken(String accessToken) {
        if (accessToken == null || !jwtProvider.validateToken(accessToken)) {
            return;
        }
        String email = jwtProvider.getSubject(accessToken);
        refreshTokenStore.remove(email);
    }

    public void revokeRefreshToken(String refreshToken) {
        if (refreshToken == null || !jwtProvider.validateToken(refreshToken)) {
            return;
        }
        String email = jwtProvider.getSubject(refreshToken);
        refreshTokenStore.remove(email);
    }

    public boolean isRefreshTokenValid(String refreshToken) {
        if (refreshToken == null || !jwtProvider.validateToken(refreshToken))
            return false;
        String email = jwtProvider.getSubject(refreshToken);
        return refreshTokenStore.matches(email, refreshToken);
    }

    public Set<String> extractAuthorities(String accessToken) {
        return jwtProvider.getAuthorities(accessToken);
    }

    public boolean validateAccessToken(String accessToken) {
        return StringUtils.hasText(accessToken) && jwtProvider.validateToken(accessToken);
    }

    public String getSubject(String accessToken) {
        return jwtProvider.getSubject(accessToken);
    }

    public int getRefreshTokenMaxAgeSeconds() {
        return (int) (jwtProvider.getRefreshExpirationMs() / 1000);
    }
}
