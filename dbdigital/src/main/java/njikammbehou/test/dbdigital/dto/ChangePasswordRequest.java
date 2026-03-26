package njikammbehou.test.dbdigital.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class ChangePasswordRequest {
    @NotBlank
    private String currentPassword;

    @NotBlank
    @Size(min = 10)
    @Pattern(regexp = "^(?=.*[A-Z])(?=.*\\d).{10,}$")
    private String newPassword;
}

