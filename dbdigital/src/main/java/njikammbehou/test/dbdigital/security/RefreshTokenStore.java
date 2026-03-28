package njikammbehou.test.dbdigital.security;

import org.springframework.stereotype.Component;

import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Component
public class RefreshTokenStore {

    private final Map<String, String> tokensByEmail = new ConcurrentHashMap<>();

    public void store(String email, String refreshToken) {
        tokensByEmail.put(email.toLowerCase(), refreshToken);
    }

    public boolean matches(String email, String refreshToken) {
        if (email == null || refreshToken == null) return false;
        return refreshToken.equals(tokensByEmail.get(email.toLowerCase()));
    }

    public void remove(String email) {
        if (email != null) {
            tokensByEmail.remove(email.toLowerCase());
        }
    }
}
