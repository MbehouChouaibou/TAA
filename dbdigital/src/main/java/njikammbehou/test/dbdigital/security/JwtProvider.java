package njikammbehou.test.dbdigital.security;

import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.util.StringUtils;

import java.nio.charset.StandardCharsets;
import java.security.Key;
import java.util.Collection;
import java.util.Date;
import java.util.Set;
import java.util.stream.Collectors;

@Component
public class JwtProvider {

    private final Key key;
    private final long expirationMs;
    private final long refreshExpirationMs;
    private final String issuer;

    public JwtProvider(@Value("${SECURITY_JWT_SECRET_KEY:${jwt.secret:change-me-please-very-secret-key-change-this}}") String secret,
                       @Value("${jwt.expiration-ms:900000}") long expirationMs,
                       @Value("${jwt.refresh-expiration-ms:1209600000}") long refreshExpirationMs,
                       @Value("${SECURITY_JWT_ISSUER:${jwt.issuer:}}") String issuer) {
        this.key = Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));
        this.expirationMs = expirationMs;
        this.refreshExpirationMs = refreshExpirationMs;
        this.issuer = issuer;
    }

    public String generateAccessToken(String subject, Set<String> authorities, Set<String> roles) {
        Date now = new Date();
        Date expiry = new Date(now.getTime() + expirationMs);
        JwtBuilder builder = Jwts.builder()
                .setSubject(subject)
                .claim("authorities", authorities)
                .claim("roles", roles)
                .setIssuedAt(now)
                .setExpiration(expiry)
                .signWith(key, SignatureAlgorithm.HS256);
        if (StringUtils.hasText(issuer)) {
            builder.setIssuer(issuer);
        }
        return builder.compact();
    }

    public String generateRefreshToken(String subject) {
        Date now = new Date();
        Date expiry = new Date(now.getTime() + refreshExpirationMs);
        return Jwts.builder()
                .setSubject(subject)
                .setIssuedAt(now)
                .setExpiration(expiry)
                .signWith(key, SignatureAlgorithm.HS256)
                .compact();
    }

    public boolean validateToken(String token) {
        try {
            Jwts.parserBuilder().setSigningKey(key).build().parseClaimsJws(token);
            return true;
        } catch (JwtException | IllegalArgumentException ex) {
            return false;
        }
    }

    public Claims parseClaims(String token) {
        return Jwts.parserBuilder().setSigningKey(key).build().parseClaimsJws(token).getBody();
    }

    public String getSubject(String token) {
        return parseClaims(token).getSubject();
    }

    public Set<String> getRoles(String token) {
        return extractClaim(token, "roles");
    }

    public Set<String> getAuthorities(String token) {
        return extractClaim(token, "authorities");
    }

    public long getRefreshExpirationMs() {
        return refreshExpirationMs;
    }

    private Set<String> extractClaim(String token, String claimName) {
        Claims claims = parseClaims(token);
        Object raw = claims.get(claimName);
        if (raw instanceof Collection<?> collection) {
            return collection.stream()
                    .filter(value -> value instanceof String)
                    .map(value -> (String) value)
                    .collect(Collectors.toSet());
        }
        return Set.of();
    }
}
