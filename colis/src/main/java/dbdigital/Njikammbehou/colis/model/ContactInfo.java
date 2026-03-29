package dbdigital.Njikammbehou.colis.model;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Embeddable
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "Reusable contact details for a sender or recipient.")
public class ContactInfo {

    @NotBlank(message = "Contact name is required.")
    @Schema(description = "Full name of the person or business contact.")
    private String fullName;

    @NotBlank(message = "Phone number is required.")
    @Column(name = "phone_number")
    @Schema(description = "Reachable phone number for pickup or delivery coordination.")
    private String phoneNumber;

    @Email(message = "Email must be valid.")
    @Schema(description = "Optional email address used for notifications.")
    private String email;
}
