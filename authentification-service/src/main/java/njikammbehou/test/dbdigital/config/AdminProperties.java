package njikammbehou.test.dbdigital.config;

import lombok.Data;
import org.springframework.boot.context.properties.ConfigurationProperties;

import java.util.LinkedHashSet;
import java.util.Set;

@Data
@ConfigurationProperties(prefix = "app.admin")
public class AdminProperties {
    private String email;
    private String password;
    private Set<String> roles = new LinkedHashSet<>(Set.of("ADMINISTRATEUR"));
    /**
     * Legacy switch kept for backward compatibility.
     * Prefer app.admin.bootstrap-mode for explicit startup behavior.
     */
    private boolean enabled = false;
    private AdminBootstrapMode bootstrapMode = AdminBootstrapMode.DISABLED;

    public AdminBootstrapMode resolveBootstrapMode() {
        if (bootstrapMode != null && bootstrapMode != AdminBootstrapMode.DISABLED) {
            return bootstrapMode;
        }
        return enabled ? AdminBootstrapMode.CREATE_IF_MISSING : AdminBootstrapMode.DISABLED;
    }
}
