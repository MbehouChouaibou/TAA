package njikammbehou.test.dbdigital.config;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import njikammbehou.test.dbdigital.model.User;
import njikammbehou.test.dbdigital.repository.UserRepository;
import org.springframework.context.event.EventListener;
import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.util.StringUtils;

import java.util.Set;
import java.util.stream.Collectors;

@Component
@RequiredArgsConstructor
@Slf4j
public class DefaultAdminInitializer {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final AdminProperties adminProperties;

    @EventListener(ApplicationReadyEvent.class)
    public void createDefaultAdmin(ApplicationReadyEvent event) {
        if (!adminProperties.isEnabled()) {
            return;
        }

        String email = adminProperties.getEmail();
        String password = adminProperties.getPassword();
        if (!StringUtils.hasText(email) || !StringUtils.hasText(password)) {
            log.warn("Default administrator not created because email or password is not configured");
            return;
        }

        if (userRepository.findByEmail(email).isPresent()) {
            log.debug("Administrator '{}' already exists, skipping seeding", email);
            return;
        }

        Set<String> normalizedRoles = adminProperties.getRoles().stream()
                .filter(StringUtils::hasText)
                .map(String::trim)
                .map(String::toUpperCase)
                .map(role -> role.startsWith("ROLE_") ? role : "ROLE_" + role)
                .collect(Collectors.toSet());

        if (normalizedRoles.isEmpty()) {
            normalizedRoles = Set.of("ROLE_ADMINISTRATEUR");
        }

        User admin = User.builder()
                .email(email)
                .password(passwordEncoder.encode(password))
                .roles(normalizedRoles)
                .enabled(true)
                .build();

        userRepository.save(admin);
        log.info("Default administrator '{}' created with roles {}", email, normalizedRoles);
    }
}
