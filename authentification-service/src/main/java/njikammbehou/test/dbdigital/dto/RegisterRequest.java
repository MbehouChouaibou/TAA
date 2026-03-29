package njikammbehou.test.dbdigital.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.Data;

import java.util.Set;

@Data
public class RegisterRequest {
    @Email
    @NotBlank
    private String email;

    @NotBlank
    @Size(min = 10, message = "Password must be at least 10 characters long")
    @Pattern(regexp = "^(?=.*[A-Z])(?=.*\\d).{10,}$",
            message = "Password must contain at least one uppercase letter and one digit")
    private String password;

    @Schema(description = "Roles to assign. Allowed values: CLIENT, AGENT, ADMINISTRATEUR, CHAUFFEUR",
            allowableValues = {"CLIENT", "AGENT", "ADMINISTRATEUR", "CHAUFFEUR"})
    private Set<Role> roles;
}

