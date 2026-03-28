package njikammbehou.test.dbdigitalg.reservation.model;

import io.swagger.v3.oas.annotations.media.Schema;

@Schema(description = "Priority tiers the operator can assign to a reservation.")
public enum PriorityStatus {

    @Schema(description = "Standard booking with no special handling.")
    NORMAL,

    @Schema(description = "VIP guests with dedicated service.")
    VIP,

    @Schema(description = "Corporate client with negotiated SLA.")
    CORPORATE,

    @Schema(description = "Partner or affiliate service level.")
    PARTNER
}
