package dbdigital.Njikammbehou.colis.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public record ContactInfoDto(
        @NotBlank(message = "Contact name is required.") String fullName,
        @NotBlank(message = "Phone number is required.") String phoneNumber,
        @Email(message = "Email must be valid.") String email
) {
}
