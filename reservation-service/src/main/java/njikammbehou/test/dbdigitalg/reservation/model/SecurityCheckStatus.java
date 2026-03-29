package njikammbehou.test.dbdigitalg.reservation.model;

import io.swagger.v3.oas.annotations.media.Schema;

@Schema(description = "Security clearance outcome for passengers on regulated routes.")
public enum SecurityCheckStatus {

    @Schema(description = "Awaiting security verification.")
    PENDING,

    @Schema(description = "Cleared for boarding.")
    CLEARED,

    @Schema(description = "Denied boarding after failed security check.")
    REJECTED,

    @Schema(description = "Requires manual inspection.")
    UNDER_REVIEW
}
