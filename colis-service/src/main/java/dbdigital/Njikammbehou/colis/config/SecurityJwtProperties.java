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
        List<@NotBlank String> readRoles,
        List<@NotBlank String> manageRoles,
        List<@NotBlank String> statusRoles,
        String issuer,
        String roleClaim,
        String authoritiesClaim
) {

    public SecurityJwtProperties {
        requiredRoles = normalizeRoles(requiredRoles, List.of("CLIENT", "AGENT", "ADMINISTRATEUR", "CHAUFFEUR"));
        readRoles = normalizeRoles(readRoles, requiredRoles);
        manageRoles = normalizeRoles(manageRoles, List.of("AGENT", "ADMINISTRATEUR"));
        statusRoles = normalizeRoles(statusRoles, List.of("AGENT", "ADMINISTRATEUR", "CHAUFFEUR"));

        roleClaim = StringUtils.hasText(roleClaim) ? roleClaim.trim() : "roles";
        authoritiesClaim = StringUtils.hasText(authoritiesClaim) ? authoritiesClaim.trim() : "authorities";
        issuer = StringUtils.hasText(issuer) ? issuer.trim() : null;
    }

    private static List<String> normalizeRoles(List<String> roles, List<String> defaultRoles) {
        if (roles == null || roles.isEmpty()) {
            return defaultRoles;
        }
        return roles.stream()
                .filter(StringUtils::hasText)
                .map(String::trim)
                .toList();
    }
}
