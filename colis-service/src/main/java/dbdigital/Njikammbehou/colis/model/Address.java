package dbdigital.Njikammbehou.colis.model;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;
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
@Schema(description = "Reusable address block for pickup, sender, or delivery locations.")
public class Address {

    @NotBlank(message = "City is required.")
    @Schema(description = "Town or city in Cameroon where the parcel is deposited or withdrawn.")
    private String city;

    @Schema(description = "Agency name when the parcel is deposited or withdrawn at a bus station.")
    private String agencyName;

    @Schema(description = "Neighborhood, quarter, or district.")
    private String quarter;

    @Schema(description = "Useful landmark for drivers or agents.")
    private String landmark;

    @Column(name = "contact_instructions")
    @Schema(description = "Short instructions that help locate the agency counter or meeting point.")
    private String contactInstructions;
}
