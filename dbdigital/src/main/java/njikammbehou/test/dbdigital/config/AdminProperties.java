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
    private boolean enabled = true;
}
