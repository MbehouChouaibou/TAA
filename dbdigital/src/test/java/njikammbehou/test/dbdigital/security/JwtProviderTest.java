package njikammbehou.test.dbdigital.security;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;

import java.nio.charset.StandardCharsets;
import java.util.List;
import java.util.Set;

import static org.assertj.core.api.Assertions.assertThat;

class JwtProviderTest {

    private static final String SECRET = "test-secret-test-secret-test-secret-123456";
    private static final long ACCESS_MS = 1_000L;
    private static final long REFRESH_MS = 10_000L;
    private final JwtProvider jwtProvider = new JwtProvider(SECRET, ACCESS_MS, REFRESH_MS, "http://localhost:8081");

    @ParameterizedTest
    @ValueSource(strings = {"CLIENT", "AGENT", "ADMINISTRATEUR", "CHAUFFEUR"})
    void issuedTokensExposeRolesAndAuthorities(String role) {
        Set<String> authorities = Set.of("ROLE_" + role);
        Set<String> baseRoles = Set.of(role);

        String token = jwtProvider.generateAccessToken("user-" + role, authorities, baseRoles);

        Claims claims = Jwts.parserBuilder()
                .setSigningKey(Keys.hmacShaKeyFor(SECRET.getBytes(StandardCharsets.UTF_8)))
                .build()
                .parseClaimsJws(token)
                .getBody();

        assertThat(claims.getSubject()).isEqualTo("user-" + role);
        assertThat(claims.getIssuer()).isEqualTo("http://localhost:8081");
        assertThat(claims.get("roles", List.class)).containsExactlyInAnyOrder(role);
        assertThat(claims.get("authorities", List.class)).containsExactlyInAnyOrder("ROLE_" + role);
        assertThat(claims.getIssuedAt()).isNotNull();
        assertThat(claims.getExpiration()).isNotNull();
    }
}
