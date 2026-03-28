package njikammbehou.test.dbdigitalg.reservation.client;

import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClient;


@Component
@RequiredArgsConstructor
public class AuthServiceClient {

    private final WebClient.Builder webClientBuilder;

    @Value("${reservation.auth-service.base-url}")
    private String authBaseUrl;

    @Value("${reservation.auth-service.profile-endpoint:/api/auth/profile}")
    private String profileEndpoint;

    public AuthProfile fetchProfile(Jwt jwt) {
        return webClientBuilder.build()
                .get()
                .uri(authBaseUrl + profileEndpoint)
                .headers(headers -> headers.setBearerAuth(jwt.getTokenValue()))
                .retrieve()
                .bodyToMono(AuthProfile.class)
                .blockOptional()
                .orElseThrow(() -> new IllegalStateException("Unable to load authenticated profile"));
    }
}
