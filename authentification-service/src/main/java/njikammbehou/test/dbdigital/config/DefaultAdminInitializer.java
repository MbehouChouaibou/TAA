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

import java.util.LinkedHashSet;
import java.util.Optional;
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
        AdminBootstrapMode mode = adminProperties.resolveBootstrapMode();
        if (mode == AdminBootstrapMode.DISABLED) {
            return;
        }

        String email = adminProperties.getEmail();
        String password = adminProperties.getPassword();
        if (!StringUtils.hasText(email) || !StringUtils.hasText(password)) {
            log.warn("Administrator bootstrap skipped because email or password is not configured");
            return;
        }

        Set<String> configuredRoles = Optional.ofNullable(adminProperties.getRoles())
                .orElseGet(LinkedHashSet::new);

        Set<String> normalizedRoles = configuredRoles.stream()
                .filter(StringUtils::hasText)
                .map(String::trim)
                .map(String::toUpperCase)
                .map(role -> role.startsWith("ROLE_") ? role : "ROLE_" + role)
                .collect(Collectors.toSet());

        if (normalizedRoles.isEmpty()) {
            normalizedRoles = Set.of("ROLE_ADMINISTRATEUR");
        }

        final Set<String> finalRoles = normalizedRoles;
        Optional<User> existingAdmin = userRepository.findByEmail(email);
        User admin;

        if (existingAdmin.isPresent()) {
            if (mode == AdminBootstrapMode.CREATE_IF_MISSING) {
                log.info("Administrator '{}' already exists, leaving credentials unchanged", email);
                return;
            }
            admin = existingAdmin.get();
            admin.setPassword(passwordEncoder.encode(password));
            admin.setRoles(finalRoles);
            admin.setEnabled(true);
        } else {
            admin = User.builder()
                    .email(email)
                    .password(passwordEncoder.encode(password))
                    .roles(finalRoles)
                    .enabled(true)
                    .build();
        }

        userRepository.save(admin);
        log.info("Administrator bootstrap mode '{}' applied for '{}' with roles {}",
                mode, email, finalRoles);
    }
}
