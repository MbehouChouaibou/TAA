package njikammbehou.test.dbdigitalg.reservation.cache;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.TimeUnit;

@Component
public class JwtTokenCache {

    private static class CacheEntry {
        String token;
        long expiryTime;

        CacheEntry(String token, long ttlMillis) {
            this.token = token;
            this.expiryTime = System.currentTimeMillis() + ttlMillis;
        }

        boolean isExpired() {
            return System.currentTimeMillis() > expiryTime;
        }
    }

    private final ConcurrentHashMap<String, CacheEntry> cache = new ConcurrentHashMap<>();

    @Value("${jwt.token.cache.enabled:true}")
    private boolean enabled;

    @Value("${jwt.token.cache.ttl-minutes:30}")
    private int ttlMinutes;

    @Value("${jwt.token.cache.max-size:1000}")
    private int maxSize;

    public void put(String key, String token) {
        if (!enabled)
            return;

        if (cache.size() >= maxSize) {
            cache.clear();
        }

        long ttlMillis = TimeUnit.MINUTES.toMillis(ttlMinutes);
        cache.put(key, new CacheEntry(token, ttlMillis));
    }

    public String get(String key) {
        if (!enabled)
            return null;

        CacheEntry entry = cache.get(key);
        if (entry == null)
            return null;

        if (entry.isExpired()) {
            cache.remove(key);
            return null;
        }

        return entry.token;
    }

    public void invalidate(String key) {
        cache.remove(key);
    }

    public void clear() {
        cache.clear();
    }
}
