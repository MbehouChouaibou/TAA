package dbdigital.Njikammbehou.colis.model;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;
import jakarta.validation.constraints.Positive;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;

@Embeddable
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "Physical dimensions of the parcel in centimeters.")
public class ParcelDimensions {

    @Positive(message = "Length must be positive.")
    @Column(precision = 10, scale = 2)
    @Schema(description = "Length in centimeters.")
    private BigDecimal lengthCm;

    @Positive(message = "Width must be positive.")
    @Column(precision = 10, scale = 2)
    @Schema(description = "Width in centimeters.")
    private BigDecimal widthCm;

    @Positive(message = "Height must be positive.")
    @Column(precision = 10, scale = 2)
    @Schema(description = "Height in centimeters.")
    private BigDecimal heightCm;
}
