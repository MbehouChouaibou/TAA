package dbdigital.Njikammbehou.colis.dto;

import jakarta.validation.constraints.Positive;

import java.math.BigDecimal;

public record ParcelDimensionsDto(
        @Positive(message = "Length must be positive.") BigDecimal lengthCm,
        @Positive(message = "Width must be positive.") BigDecimal widthCm,
        @Positive(message = "Height must be positive.") BigDecimal heightCm
) {
}
