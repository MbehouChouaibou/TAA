package njikammbehou.test.dbdigitalg.reservation.model;

import io.swagger.v3.oas.annotations.media.Schema;

@Schema(description = "Defined lifecycle statuses for reservations.")
public enum ReservationStatus {

    @Schema(description = "Reservation has been created but not yet confirmed.")
    PENDING,

    @Schema(description = "Reservation has been confirmed and is awaiting fulfillment.")
    CONFIRMED,

    @Schema(description = "Reservation has been cancelled by the customer or staff.")
    CANCELLED,

    @Schema(description = "Reservation period has been completed.")
    COMPLETED
}
