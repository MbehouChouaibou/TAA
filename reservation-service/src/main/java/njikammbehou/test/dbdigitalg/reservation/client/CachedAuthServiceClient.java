package njikammbehou.test.dbdigitalg.reservation.client;

import lombok.extern.slf4j.Slf4j;
import njikammbehou.test.dbdigitalg.reservation.cache.JwtTokenCache;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClient;

@Slf4j
@Component
public class CachedAuthServiceClient {

    private final AuthServiceClient authServiceClient;
    private final JwtTokenCache tokenCache;

    @Value("${jwt.token.cache.enabled:true}")
    private boolean cacheEnabled;

    @Autowired
    public CachedAuthServiceClient(AuthServiceClient authServiceClient,
            JwtTokenCache tokenCache) {
        this.authServiceClient = authServiceClient;
        this.tokenCache = tokenCache;
    }

    /**
     * Get auth profile with caching to minimize auth service calls
     */
    public AuthProfile fetchProfileWithCache(Jwt jwt) {
        if (!cacheEnabled) {
            return authServiceClient.fetchProfile(jwt);
        }

        // Check cache first
        String tokenValue = jwt.getTokenValue();
        String cachedKey = "profile:" + hashToken(tokenValue);
        String cached = tokenCache.get(cachedKey);

        if (cached != null) {
            log.debug("Returning cached auth profile for token");
            return deserializeProfile(cached);
        }

        // Fetch from auth service and cache
        try {
            AuthProfile profile = authServiceClient.fetchProfile(jwt);
            if (profile != null) {
                tokenCache.put(cachedKey, serializeProfile(profile));
                log.debug("Cached auth profile for token");
            }
            return profile;
        } catch (Exception e) {
            log.warn("Failed to get profile from auth service: {}", e.getMessage());
            throw e;
        }
    }

    /**
     * Validate token locally before calling auth service
     */
    public boolean validateTokenLocally(String token) {
        try {
            // Simple check: token format is valid (3 dot-separated parts)
            String[] parts = token.split("\\.");
            return parts.length == 3 && !parts[0].isEmpty() && !parts[1].isEmpty() && !parts[2].isEmpty();
        } catch (Exception e) {
            return false;
        }
    }

    /**
     * Invalidate cached profile (e.g., on logout)
     */
    public void invalidateProfile(String tokenValue) {
        String cachedKey = "profile:" + hashToken(tokenValue);
        tokenCache.invalidate(cachedKey);
        log.debug("Invalidated cached profile for token");
    }

    private String hashToken(String token) {
        return String.valueOf(token.hashCode());
    }

    private String serializeProfile(AuthProfile profile) {
        return profile.id() + "|" + profile.fullName() + "|" + profile.email();
    }

    private AuthProfile deserializeProfile(String serialized) {
        String[] parts = serialized.split("\\|");
        if (parts.length != 3) {
            return null;
        }
        return new AuthProfile(parts[0], parts[1], parts[2]);
    }
}
