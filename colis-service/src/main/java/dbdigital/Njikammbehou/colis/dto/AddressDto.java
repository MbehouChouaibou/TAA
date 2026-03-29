package dbdigital.Njikammbehou.colis.dto;

import jakarta.validation.constraints.NotBlank;

public record AddressDto(
        @NotBlank(message = "City is required.") String city,
        String agencyName,
        String quarter,
        String landmark,
        String contactInstructions
) {
}
