package njikammbehou.test.dbdigital.config;

import njikammbehou.test.dbdigital.model.User;
import njikammbehou.test.dbdigital.repository.UserRepository;
import org.junit.jupiter.api.Test;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;
import java.util.Set;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

class DefaultAdminInitializerTest {

    private final UserRepository userRepository = mock(UserRepository.class);
    private final PasswordEncoder passwordEncoder = mock(PasswordEncoder.class);
    private final AdminProperties adminProperties = new AdminProperties();
    private final DefaultAdminInitializer initializer =
            new DefaultAdminInitializer(userRepository, passwordEncoder, adminProperties);

    @Test
    void createIfMissingCreatesAdministrator() {
        adminProperties.setBootstrapMode(AdminBootstrapMode.CREATE_IF_MISSING);
        adminProperties.setEmail("admin@example.com");
        adminProperties.setPassword("Admin12345");
        adminProperties.setRoles(Set.of("ADMINISTRATEUR"));

        when(userRepository.findByEmail("admin@example.com")).thenReturn(Optional.empty());
        when(passwordEncoder.encode("Admin12345")).thenReturn("encoded-password");

        initializer.createDefaultAdmin(null);

        verify(userRepository).save(any(User.class));
    }

    @Test
    void createIfMissingDoesNotOverwriteExistingAdministrator() {
        adminProperties.setBootstrapMode(AdminBootstrapMode.CREATE_IF_MISSING);
        adminProperties.setEmail("admin@example.com");
        adminProperties.setPassword("Admin12345");

        when(userRepository.findByEmail("admin@example.com"))
                .thenReturn(Optional.of(User.builder()
                        .email("admin@example.com")
                        .password("existing")
                        .roles(Set.of("ROLE_ADMINISTRATEUR"))
                        .enabled(true)
                        .build()));

        initializer.createDefaultAdmin(null);

        verify(userRepository, never()).save(any(User.class));
        verify(passwordEncoder, never()).encode(any());
    }

    @Test
    void upsertUpdatesExistingAdministrator() {
        adminProperties.setBootstrapMode(AdminBootstrapMode.UPSERT);
        adminProperties.setEmail("admin@example.com");
        adminProperties.setPassword("Admin12345");
        adminProperties.setRoles(Set.of("ADMINISTRATEUR"));

        User existing = User.builder()
                .email("admin@example.com")
                .password("old")
                .roles(Set.of("ROLE_CLIENT"))
                .enabled(false)
                .build();

        when(userRepository.findByEmail("admin@example.com")).thenReturn(Optional.of(existing));
        when(passwordEncoder.encode("Admin12345")).thenReturn("encoded-password");

        initializer.createDefaultAdmin(null);

        verify(userRepository).save(existing);
    }
}
