package dbdigital.Njikammbehou.colis.config;

import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Component;

@Component
@Profile("prod")
public class ProductionSecretsValidator {

    private static final String DEFAULT_SECRET_PLACEHOLDER = "change-me-to-a-32-character-shared-secret";

    public ProductionSecretsValidator(SecurityJwtProperties properties) {
        if (DEFAULT_SECRET_PLACEHOLDER.equals(properties.secretKey())) {
            throw new IllegalStateException(
                    "SECURITY_JWT_SECRET_KEY must be configured with a real shared secret before starting in the prod profile."
            );
        }
    }
}
