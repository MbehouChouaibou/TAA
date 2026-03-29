package dbdigital.Njikammbehou.colis.config;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.util.StringUtils;
import org.springframework.validation.annotation.Validated;

import java.util.List;

@Validated
@ConfigurationProperties(prefix = "security.jwt")
public record SecurityJwtProperties(
        @NotBlank
        @Size(min = 32, message = "security.jwt.secret-key must contain at least 32 characters for HS256.")
        String secretKey,
        List<@NotBlank String> requiredRoles,
        String issuer,
        String roleClaim,
        String authoritiesClaim
) {

    public SecurityJwtProperties {
        requiredRoles = requiredRoles == null || requiredRoles.isEmpty()
                ? List.of("CLIENT", "AGENT", "ADMINISTRATEUR", "CHAUFFEUR")
                : requiredRoles.stream()
                .filter(StringUtils::hasText)
                .map(String::trim)
                .toList();

        roleClaim = StringUtils.hasText(roleClaim) ? roleClaim.trim() : "roles";
        authoritiesClaim = StringUtils.hasText(authoritiesClaim) ? authoritiesClaim.trim() : "authorities";
        issuer = StringUtils.hasText(issuer) ? issuer.trim() : null;
    }
}
