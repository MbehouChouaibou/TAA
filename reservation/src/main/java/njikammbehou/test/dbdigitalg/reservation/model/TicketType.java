package njikammbehou.test.dbdigitalg.reservation.model;

import io.swagger.v3.oas.annotations.media.Schema;

@Schema(description = "Defines ticket categories sold by the bus operator.")
public enum TicketType {

    @Schema(description = "Regular seating.")
    CLASSIC,

    @Schema(description = "Upgraded service with recliner seats and extras.")
    VIP
}
