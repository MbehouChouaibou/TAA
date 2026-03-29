package njikammbehou.test.dbdigital.dto;

import io.swagger.v3.oas.annotations.media.Schema;

@Schema(description = "User roles")
public enum Role {
    CLIENT,
    AGENT,
    ADMINISTRATEUR,
    CHAUFFEUR
}

